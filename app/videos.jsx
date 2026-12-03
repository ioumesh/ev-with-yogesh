'use client';
import {useRef,useState} from 'react';
import catalog from '../config/videos.json';
import {media,outsideTab} from '../config/site';
import {YouTubeIcon} from './icons';
import VideoPopup,{youtubeLink} from './video-popup';

const {libraryFormats:formats,featuredFormats,topics}=media;

function VideoCard({item,onPlay}){
  const href=youtubeLink(item);
  return <article className={'video-card '+item.kind}>
    <div className="real-thumbnail">
      <button type="button" className="thumbnail-trigger" aria-haspopup="dialog" aria-label={'Play '+item.title} onClick={onPlay}>
        <img src={item.thumbnail} alt="" loading="lazy" decoding="async"/>
        <span className="play" aria-hidden="true">▶</span>
        {(item.duration || item.kind==='short') && <span className="video-duration">{item.duration || 'Short'}</span>}
      </button>
    </div>
    <div className="video-label"><small>{item.category}</small><strong>{item.title}</strong>
      <a className="watch-external" href={href} {...outsideTab} aria-label={'Watch on YouTube: '+item.title}><YouTubeIcon/> Watch on YouTube</a>
    </div>
  </article>;
}

export default function Videos({library=false}){
  const [format,setFormat]=useState(library?'all':'video');
  const [topic,setTopic]=useState(topics[0]);
  const [search,setSearch]=useState('');
  const [visible,setVisible]=useState(12);
  const [playing,setPlaying]=useState(null);
  const opener=useRef(null);
  const closeVideo=()=>{
    setPlaying(null);
    requestAnimationFrame(()=>opener.current?.focus());
  };
  const filtered=catalog.filter(item=>(format==='all'||item.kind===format)&&(topic===topics[0]||item.category===topic)&&item.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  const options=library?formats:featuredFormats;
  return <>
    <div className="tabs" role="group" aria-label="Video format">{options.map(([key,label])=><button key={key} type="button" aria-pressed={key===format} onClick={()=>{setFormat(key);setVisible(12);setPlaying(null);}}>{label}</button>)}</div>
    {library && <div className="library-filters fields">
      <label>Topic<select value={topic} onChange={e=>{setTopic(e.target.value);setVisible(12);setPlaying(null);}}>{topics.map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Search titles<input type="search" placeholder="Search videos" value={search} onChange={e=>{setSearch(e.target.value);setVisible(12);setPlaying(null);}}/></label>
      <p className="small" aria-live="polite">{filtered.length} {filtered.length===1?'upload':'uploads'}</p>
    </div>}
    <div className={'video-grid '+(format==='short'?'shorts':'')}>{filtered.slice(0,library?visible:3).map(item=><VideoCard key={item.id} item={item} onPlay={event=>{opener.current=event.currentTarget;setPlaying(item);}}/>)}</div>
    {playing && <VideoPopup item={playing} onClose={closeVideo}/>}
    {filtered.length===0 && <p>No uploads match those filters.</p>}
    {library ? filtered.length>visible && <button type="button" className="btn outline library" onClick={()=>setVisible(visible+12)}>Show more uploads</button>
      : <a className="btn outline library" href="/videos/">Explore All Videos &amp; Shorts →</a>}
  </>;
}
