'use client';
import {useEffect,useState} from 'react';
import {estimateRange,estimateSavings} from './calculator/math';
import {savingsFields,savingsPresets,readSavingsSettings} from './calculator/savings/settings';
import SavingsActions from './calculator/savings/actions';

const rangePresets = {
  Scooter: {battery:3,consumption:30},
  Motorcycle: {battery:4,consumption:40},
  '3-wheeler': {battery:8,consumption:65},
  Car: {battery:55,consumption:140},
  SUV: {battery:79,consumption:180}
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

function Results({metrics,range}){
  return <dl className={range?"tool-results":"tool-results savings-results"} aria-live="polite">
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
  useEffect(()=>{
    if(range) return;
    const restore=()=>{
      const settings=readSavingsSettings(window.location.hash);
      setVehicle(settings.vehicle);
      setValues(settings.values);
    };
    if(window.location.hash) restore();
    window.addEventListener('hashchange',restore);
    return ()=>window.removeEventListener('hashchange',restore);
  },[range]);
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
    const {monthlyDistance,petrolPerKm,evPerKm,monthly,yearly,fiveYears,payback,carbonAvoided}=estimateSavings(values);
    metrics=[
      ['Monthly savings',money.format(monthly),money.format(yearly)+' per year'],
      ['5-year savings',money.format(fiveYears),'Includes the difference in purchase price'],
      ['Petrol running cost',perKm.format(petrolPerKm)+'/km',money.format(monthlyDistance*petrolPerKm)+' per month'],
      ['EV running cost',perKm.format(evPerKm)+'/km',money.format(monthlyDistance*evPerKm)+' per month'],
      ['Payback',payback===0?'Immediate':payback===null?'No payback':number.format(payback)+(payback===1?' month':' months')],
      [carbonAvoided<0?'Extra operating CO₂':'Operating CO₂ avoided',Math.round(Math.abs(carbonAvoided)).toLocaleString('en-IN')+' kg/year','Indian grid factor, FY 2022–23'],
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
          {Object.entries(savingsFields).map(([key,settings])=>key==='premium'?
            <div className="wide-field" key={key}>{field(key,...settings)}<p className="small premium-note">Enter a negative amount if the EV costs less upfront.</p></div>:field(key,...settings))}
        </>}
      </div>
    </section>
    <section aria-label="Calculator results">
      <Results metrics={metrics} range={range}/>
      {!range && <SavingsActions vehicle={vehicle} values={values} metrics={metrics}/>}
      <details className="method tool-method"><summary>How the estimate works</summary>
        {range ? <p>Usable energy is battery capacity × usable share × battery health. Range is usable energy in Wh divided by adjusted Wh/km. The estimate uses illustrative factors of ×0.95 for city, ×1.20 for highway, ×1.12 for AC, ×1.08 for heavy load and ×1.15 for cold weather.</p>
        : <><p>Petrol cost per km is petrol price divided by mileage, plus servicing. EV cost per km is energy use adjusted for 90% charging efficiency, multiplied by the tariff, plus servicing. Five-year savings subtract the difference in upfront prices. Payback is the number of months of savings needed to recover a positive EV premium.</p><p>Operating CO₂ compares petrol combustion at 2.31 kg per litre with grid electricity at 0.716 kg per kWh. It covers driving and charging emissions. <a className="text-link" href="https://cea.nic.in/wp-content/uploads/baseline/2024/01/User_Guide__Version_19.0-1.pdf#page=4">CEA grid factor for FY 2022–23</a></p></>}
      </details>
      <p className="small tool-note">Vehicle presets are examples. Use your own readings and prices for a closer estimate.</p>
    </section>
  </div>;
}
