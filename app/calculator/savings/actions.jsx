'use client';
import {useState} from 'react';
import {savingsFields,shareSavingsResult} from '../../../config/savings';

export default function SavingsActions({vehicle,values,metrics}){
  const [status,setStatus]=useState('');
  const [manual,setManual]=useState('');
  const url=()=>shareSavingsResult(window.location.href,vehicle,values);
  return <div className="surface report-actions">
    <div className="actions">
      <button className="btn amber" type="button" onClick={async()=>{
        try{
          const {createSavingsReport}=await import('./report');
          const inputs=Object.entries(savingsFields).map(([key,[label,unit]])=>[label,values[key]+' '+unit]);
          createSavingsReport(vehicle,inputs,metrics).save('ev-with-yogesh-savings-estimate.pdf');
          setStatus('PDF report ready.');
        }catch{setStatus('The report could not be downloaded. Try again.');}
      }}>Download PDF report</button>
      <button className="btn outline" type="button" onClick={async()=>{
        const href=url();
        try{await navigator.clipboard.writeText(href);setManual('');setStatus('Result link copied.');}
        catch{setManual(href);setStatus('Copy the result link below.');}
      }}>Copy result link</button>
      <button className="btn outline" type="button" onClick={()=>window.open('https://wa.me/?text='+encodeURIComponent(url()),'_blank','noopener,noreferrer')}>WhatsApp</button>
    </div>
    {manual && <label className="manual-link">Result link<input readOnly value={manual} onFocus={event=>event.target.select()}/></label>}
    {status && <p className="small" role="status">{status}</p>}
    <p className="small">Result links include your inputs and use the site’s existing access settings.</p>
  </div>;
}
