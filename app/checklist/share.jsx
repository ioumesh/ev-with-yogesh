'use client';
import {useState} from 'react';
import {checklistPage} from '../../config/site';

export default function ChecklistShare(){
  const [status,setStatus]=useState('');
  const [manual,setManual]=useState('');
  const url=()=>new URL(checklistPage.url,window.location.origin).href;
  return <div className="checklist-share">
    <div className="actions">
      <a className="btn amber" href={checklistPage.pdf} download>Download PDF checklist</a>
      <button className="btn outline" type="button" onClick={async()=>{
        const link=url();
        try{await navigator.clipboard.writeText(link);setManual('');setStatus('Checklist link copied.');}
        catch{setManual(link);setStatus('Copy the checklist link below.');}
      }}>Copy checklist link</button>
      <button className="btn outline" type="button" onClick={()=>window.open('https://wa.me/?text='+encodeURIComponent(checklistPage.title+' '+url()),'_blank','noopener,noreferrer')}>Share on WhatsApp</button>
    </div>
    {manual && <label className="manual-link">Checklist link<input readOnly value={manual} onFocus={event=>event.target.select()}/></label>}
    {status && <p className="small" role="status">{status}</p>}
  </div>;
}
