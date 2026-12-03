'use client';
import {useState} from 'react';

const rupees = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const rates = { Petrol: [102,13], Diesel:[90,17] };
const styles = {City:0.9,Mixed:1,Highway:1.17};
const defaults = {capacity:55,usable:95,soh:100,consumption:125,charge:8,days:30,ac:0,load:0,cold:0,loss:10,evPrice:0,icePrice:0,evService:0,iceService:0,evResale:0,iceResale:0};

function money(value) {return rupees.format(value);}
export function Calculator({full=false}) {
  const [distance,setDistance] = useState(60);
  const [fuel,setFuel] = useState('Petrol');
  const [style,setStyle] = useState('Mixed');
  const [values,setValues] = useState(defaults);
  const [price,setPrice] = useState(rates.Petrol[0]);
  const [mileage,setMileage] = useState(rates.Petrol[1]);
  const efficiency = values.consumption * styles[style] * (1+(values.ac+values.load)/100);
  const energy = values.capacity * values.usable/100 * values.soh/100 * (1-values.cold/100);
  const range = energy*1000/efficiency;
  const monthlyDistance = distance*values.days;
  const charging = monthlyDistance * efficiency/1000 / (1-values.loss/100) * values.charge;
  const fueling = monthlyDistance * price/mileage;
  const savings = fueling-charging;
  const evTotal = values.evPrice + 60*charging + 5*values.evService - values.evResale;
  const iceTotal = values.icePrice + 60*fueling + 5*values.iceService - values.iceResale;
  const fuelSelect = event => {
    const selected = event.target.value;
    setFuel(selected); setPrice(rates[selected][0]); setMileage(rates[selected][1]);
  };
  const field = (key,label,min,max,step=1) => <NumberField key={key} label={label} min={min} max={max} step={step} value={values[key]} update={value=>setValues(previous=>({...previous,[key]:value}))}/>;
  return <div className="calculator-grid">
    <div className="inputs">
      <label className="range-label" htmlFor={full?'full-km':'daily-km'}>Daily driving distance <output>{distance} km / day</output></label>
      <input id={full?'full-km':'daily-km'} type="range" min="0" max={full?400:150} value={distance} style={{'--progress':distance/(full?400:150)*100+'%'}} onChange={e=>setDistance(Number(e.target.value))}/>
      <div className="scale"><span>0 km</span><span>{full?200:75} km</span><span>{full?400:150} km</span></div>
      <fieldset className="fuel-options">
        <legend>Compare with</legend>
        <div>{Object.keys(rates).map(type=><label key={type}><input type="radio" name={full?'full-fuel':'preview-fuel'} value={type} checked={fuel===type} onChange={fuelSelect}/><span>{type}</span></label>)}</div>
      </fieldset>
      {full && <>
        <div className="fields compact primary-fields">
          <label>Driving condition<select value={style} onChange={e=>setStyle(e.target.value)}>{Object.keys(styles).map(key=><option key={key}>{key}</option>)}</select></label>
          {field('capacity','Battery capacity (kWh)',.1,250,.1)}
          <NumberField label={fuel+' price (₹/L)'} min={0} max={500} step={.1} value={price} update={setPrice}/>
          {field('charge','Electricity tariff (₹/kWh)',0,100,.1)}
        </div>
        <details className="advanced"><summary>Battery, driving &amp; vehicle costs</summary>
        <h3>Battery &amp; driving</h3><div className="fields">
          {field('usable','Usable battery (%)',1,100)}{field('soh','Battery state of health (%)',1,100)}{field('consumption','Baseline consumption (Wh/km)',1,1000)}{field('ac','AC / accessory overhead (%)',0,100)}{field('load','Extra load overhead (%)',0,100)}{field('cold','Cold-weather capacity loss (%)',0,90)}{field('days','Driving days per month',1,31)}
        </div>
        <h3>Energy prices</h3><div className="fields">
          <NumberField label="Fuel efficiency (km/L)" min={.1} max={150} step={.1} value={mileage} update={setMileage}/>{field('loss','Charging losses (%)',0,80)}
        </div>
        <h3>Purchase, upkeep &amp; resale</h3><div className="fields">
          {field('evPrice','EV purchase price (₹)',0,100000000)}{field('icePrice','Fuel vehicle purchase price (₹)',0,100000000)}{field('evService','EV annual upkeep (₹)',0,10000000)}{field('iceService','Fuel vehicle annual upkeep (₹)',0,10000000)}{field('evResale','EV resale after 5 years (₹)',0,100000000)}{field('iceResale','Fuel vehicle resale after 5 years (₹)',0,100000000)}
        </div>
        <p className="small">Enter on-road prices and include expected insurance, finance charges and other ownership expenses in annual upkeep as applicable.</p></details>
      </>}
      {!full && <p className="small">Illustrative estimate · 30 days/month · ₹{price}/L at {mileage} km/L · ₹8/kWh</p>}
    </div>
    <div className="estimate">
      <div className="savings-summary" aria-live="polite">
        <div><span>Monthly energy savings</span><strong>{money(savings)}</strong></div>
        <div><span>5-year energy savings</span><strong>{money(savings*60)}</strong></div>
      </div>
      {full && <dl className="results" aria-live="polite">
        <div><dt>Estimated EV range</dt><dd>{Math.round(range)} km</dd></div>
        <div><dt>Monthly charging</dt><dd>{money(charging)}</dd></div>
        <div><dt>Monthly fuel</dt><dd>{money(fueling)}</dd></div>
        <div><dt>5-year EV ownership cost</dt><dd>{money(evTotal)}</dd></div>
        <div><dt>5-year fuel vehicle ownership cost</dt><dd>{money(iceTotal)}</dd></div>
        <div><dt>5-year EV ownership savings</dt><dd className={iceTotal>=evTotal?'positive':'negative'}>{money(iceTotal-evTotal)}</dd></div>
      </dl>}
      {full ? <details className="method"><summary>How these estimates are calculated</summary><p>Range divides the energy available after usable-capacity, battery health and cold-weather adjustments by adjusted consumption. City and highway apply illustrative factors of 0.90 and 1.17 to mixed consumption. AC and load add percentage overhead. Charging costs include grid energy lost during charging. Five-year ownership cost combines purchase, energy and upkeep and deducts resale. Defaults are illustrative.</p></details> : <a className="btn dark full-link" href="/calculator/">Open Full TCO &amp; Range Calculator →</a>}
    </div>
  </div>;
}

function NumberField({label,min,max,step,value,update}) {
  const [draft,setDraft] = useState(null);
  return <label>{label}<input type="number" min={min} max={max} step={step} value={draft??value} onChange={event=>{
    const next=event.target.value;
    setDraft(next);
    if(next!=='' && Number(next)>=min && Number(next)<=max) update(Number(next));
  }} onBlur={()=>setDraft(null)}/></label>;
}
