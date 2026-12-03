'use client';
import {useState} from 'react';
import {channel} from './content';

const groups = [
  {label:'Long-Form Deep Dives', path:'/videos', items:[['0% Battery Discharge & RSA Test','Range & roadside assistance','battery discharge RSA test'],['10,000 km Ownership Cost','Long-term ownership','10000 km ownership cost'],['EV Resale Value Truth','Buying & resale','EV resale value']]},
  {label:'60-Sec Quick Shorts', path:'/shorts', items:[['Hidden EV Features','Features','hidden EV features'],['Charging Mistakes','Charging','charging mistakes'],['OBD Battery Check','Battery health','OBD battery check']]}
];
export default function Videos(){
  const [active,setActive] = useState(0);
  const group=groups[active];
  return <>
    <div className="tabs" role="group" aria-label="Video categories">{groups.map(({label},i)=><button key={label} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}>{label}</button>)}</div>
    <div className={'video-grid '+(active?'shorts':'')}>{group.items.map(([title,category,query],index)=><a className="video-card" key={title} href={channel+'/search?query='+encodeURIComponent(query)}>
      <div className={'thumbnail thumbnail-'+index}><span className="thumb-category">{category}</span><span className="play" aria-hidden="true">▶</span></div>
      <div className="video-label"><strong>{title}</strong><span aria-hidden="true">↗</span></div>
    </a>)}</div>
    <a className="btn outline library" href={channel+group.path}>Explore All Videos &amp; Shorts →</a>
  </>;
}
