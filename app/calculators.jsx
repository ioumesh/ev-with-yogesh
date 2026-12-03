'use client';
import {useState} from 'react';
import {estimateRange,estimateSavings} from './calculator/math';

const rangePresets = {
  Scooter: {battery:3,consumption:30},
  Motorcycle: {battery:4,consumption:40},
  '3-wheeler': {battery:8,consumption:65},
  Car: {battery:55,consumption:140},
  SUV: {battery:79,consumption:180}
};
const savingsPresets = {
  Scooter: {consumption:30,mileage:45,petrolService:0.5,evService:0.2,premium:20000},
  Motorcycle: {consumption:40,mileage:40,petrolService:0.6,evService:0.25,premium:30000},
  Car: {consumption:140,mileage:15,petrolService:1.2,evService:0.6,premium:150000}
};
const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const perKm = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2});
const number = new Intl.NumberFormat('en-IN',{maximumFractionDigits:1});
const decimal = new Intl.NumberFormat('en-IN',{maximumFractionDigits:2});

function NumberField({label,unit,min=0,max,step=1,value,onChange}){
  const [draft,setDraft]=useState(null);
  return <label>{label}<span className="unit-field">
    <input type="number" min={min} max={max} step={step} value={draft??value} onChange={event=>{
      const raw=event.target.value;
      const next=Number(raw);
      setDraft(raw);
      if(raw!=='' && Number.isFinite(next) && next>=min && next<=max) onChange(next);
    }} onBlur={()=>setDraft(null)}/>
    <span aria-hidden="true">{unit}</span>
  </span></label>;
}

function Results({metrics}){
  return <dl className="tool-results" aria-live="polite">
    {metrics.map(([label,value,note])=><div key={label}>
      <dt>{label}</dt><dd>{value}</dd>{note && <dd className="metric-note">{note}</dd>}
    </div>)}
  </dl>;
}

export function Calculator({kind}){
  const range=kind==='range';
  const presets=range?rangePresets:savingsPresets;
  const [vehicle,setVehicle]=useState('Scooter');
  const [values,setValues]=useState(()=>range?
    {...rangePresets.Scooter,usable:95,health:100,driving:'Mixed',ac:false,load:false,cold:false}:
    {...savingsPresets.Scooter,distance:40,days:26,petrol:100,tariff:8}
  );
  const update=(key,value)=>setValues(previous=>({...previous,[key]:value}));
  const field=(key,label,unit,max,step=1,min=0)=>
    <NumberField key={vehicle+key} label={label} unit={unit} min={min} max={max} step={step} value={values[key]} onChange={value=>update(key,value)}/>;
  let metrics;
  if(range){
    const {energy,adjusted,ratedRange,range:distance}=estimateRange(values);
    metrics=[
      ['Estimated range',number.format(distance)+' km','Per full charge with these settings'],
      ['Range at baseline consumption',number.format(ratedRange)+' km'],
      ['Usable battery energy',decimal.format(energy)+' kWh'],
      ['Adjusted consumption',number.format(adjusted)+' Wh/km']
    ];
  }else{
    const {monthlyDistance,petrolPerKm,evPerKm,monthly,yearly,fiveYears,payback}=estimateSavings(values);
    metrics=[
      ['Monthly savings',money.format(monthly),money.format(yearly)+' per year'],
      ['5-year savings',money.format(fiveYears),'Includes the difference in purchase price'],
      ['Petrol running cost',perKm.format(petrolPerKm)+'/km',money.format(monthlyDistance*petrolPerKm)+' per month'],
      ['EV running cost',perKm.format(evPerKm)+'/km',money.format(monthlyDistance*evPerKm)+' per month'],
      ['Payback',payback===0?'Immediate':payback===null?'No payback':number.format(payback)+(payback===1?' month':' months')],
      ['Monthly distance',number.format(monthlyDistance)+' km']
    ];
  }
  return <div className="tool-layout">
    <section className="surface tool-inputs" aria-label="Calculator inputs">
      <div className="fields tool-fields">
        <label className="wide-field">Vehicle type<select value={vehicle} onChange={event=>{
          const selected=event.target.value;
          setVehicle(selected);
          setValues(previous=>({...previous,...presets[selected],...(selected==='Car'||selected==='SUV'?{}:{ac:false})}));
        }}>{Object.keys(presets).map(type=><option key={type}>{type}</option>)}</select></label>
        {range ? <>
          {field('battery','Battery capacity','kWh',350,.1,.1)}
          {field('consumption','Baseline consumption','Wh/km',1000,1,1)}
          {field('usable','Usable battery','%',100,1,1)}
          {field('health','Battery health','%',100,1,1)}
          <label className="wide-field">Driving conditions<select value={values.driving} onChange={event=>update('driving',event.target.value)}><option>City</option><option>Mixed</option><option>Highway</option></select></label>
          <fieldset className="condition-toggles wide-field"><legend>Adjust for your drive</legend>
            {((vehicle==='Car'||vehicle==='SUV')?[['ac','AC on']]:[]).concat([['load','Heavy load'],['cold','Cold weather']]).map(([key,label])=><label key={key}><input type="checkbox" checked={values[key]} onChange={event=>update(key,event.target.checked)}/>{label}</label>)}
          </fieldset>
        </> : <>
          {field('distance','Daily distance','km',1000,1)}
          {field('days','Driving days per month','days',31,1)}
          {field('petrol','Petrol price','₹/L',500,.01)}
          {field('mileage','Petrol mileage','km/L',250,.1,.1)}
          {field('consumption','EV consumption','Wh/km',1000,1,1)}
          {field('tariff','Electricity tariff','₹/kWh',100,.01)}
          <details className="advanced wide-field">
            <summary>Servicing &amp; purchase price</summary>
            <div className="fields tool-fields">
              {field('petrolService','Petrol servicing','₹/km',100,.01)}
              {field('evService','EV servicing','₹/km',100,.01)}
              <div className="wide-field">{field('premium','EV purchase price minus petrol','₹',10000000,1,-10000000)}</div>
            </div>
          </details>
        </>}
      </div>
    </section>
    <section aria-label="Calculator results">
      <Results metrics={metrics}/>
      <details className="method tool-method"><summary>How the estimate works</summary>
        {range ? <p>Usable energy is battery capacity × usable share × battery health. Range is usable energy in Wh divided by adjusted Wh/km. The estimate uses illustrative factors of ×0.95 for city, ×1.20 for highway, ×1.12 for AC, ×1.08 for heavy load and ×1.15 for cold weather.</p>
        : <p>Running costs include energy and servicing. The EV calculation assumes 90% charging efficiency. Monthly savings use your monthly distance. Five-year savings subtract the purchase-price difference, and payback divides a positive EV premium by positive monthly savings.</p>}
      </details>
      <p className="small tool-note">Vehicle presets are examples. Use your own readings and prices for a closer estimate.</p>
    </section>
  </div>;
}
