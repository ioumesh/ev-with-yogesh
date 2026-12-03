'use client';
import {useState} from 'react';
import catalog from './catalog.json';

const formats=[['all','All uploads'],['video','Long-form'],['short','Shorts']];
const topics=['All topics','Range & efficiency','Charging & battery','Ownership & costs','Buying & comparisons','Reviews & features'];

function VideoCard({item}){
  const href=item.kind==='short'?'https://www.youtube.com/shorts/'+item.id:'https://www.youtube.com/watch?v='+item.id;
  return <a className={'video-card '+item.kind} href={href}>
    <div className="real-thumbnail">
      <img src={item.thumbnail} alt="" loading="lazy" decoding="async"/>
      <span className="play" aria-hidden="true">▶</span>
      {(item.duration || item.kind==='short') && <span className="video-duration">{item.duration || 'Short'}</span>}
    </div>
    <div className="video-label"><small>{item.category}</small><strong>{item.title}</strong></div>
  </a>;
}

export default function Videos({library=false}){
  const [format,setFormat]=useState(library?'all':'video');
  const [topic,setTopic]=useState(topics[0]);
  const [search,setSearch]=useState('');
  const [visible,setVisible]=useState(12);
  const filtered=catalog.filter(item=>(format==='all'||item.kind===format)&&(topic===topics[0]||item.category===topic)&&item.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  const options=library?formats:[['video','Long-Form Deep Dives'],['short','60-Sec Quick Shorts']];
  return <>
    <div className="tabs" role="group" aria-label="Video format">{options.map(([key,label])=><button key={key} type="button" aria-pressed={key===format} onClick={()=>{setFormat(key);setVisible(12);}}>{label}</button>)}</div>
    {library && <div className="library-filters fields">
      <label>Topic<select value={topic} onChange={e=>{setTopic(e.target.value);setVisible(12);}}>{topics.map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Search titles<input type="search" placeholder="Search videos" value={search} onChange={e=>{setSearch(e.target.value);setVisible(12);}}/></label>
      <p className="small" aria-live="polite">{filtered.length} {filtered.length===1?'upload':'uploads'}</p>
    </div>}
    <div className={'video-grid '+(format==='short'?'shorts':'')}>{filtered.slice(0,library?visible:3).map(item=><VideoCard key={item.id} item={item}/>)}</div>
    {filtered.length===0 && <p>No uploads match those filters.</p>}
    {library ? filtered.length>visible && <button type="button" className="btn outline library" onClick={()=>setVisible(visible+12)}>Show more uploads</button>
      : <a className="btn outline library" href="/videos/">Explore All Videos &amp; Shorts →</a>}
  </>;
}
