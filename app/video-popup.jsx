'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {media,outsideTab} from '../config/site';
import {YouTubeIcon} from './icons';

export function youtubeLink(item){
  return (item.kind==='short'?media.shortsBase:media.watchBase)+item.id;
}
export default function VideoPopup({item,onClose}){
  const dialog=useRef(null);
  const titleId=useId();
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const node=dialog.current;
    node.showModal();
    setReady(true);
    return ()=>{if(node.open) node.close();};
  },[]);
  return <dialog ref={dialog} className="video-popup" aria-labelledby={titleId}
    onCancel={event=>{event.preventDefault();onClose();}}
    onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
    <div className="video-popup-inner">
      <div className="video-popup-heading"><h2 id={titleId}>{item.title}</h2><button type="button" className="video-close" aria-label="Close video" onClick={onClose} autoFocus>×</button></div>
      <div className={'popup-player '+(item.kind==='short'?'popup-short':'')}>
        {ready && <iframe src={media.embedBase+item.id+'?autoplay=1&playsinline=1'} title={item.title} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>}
      </div>
      <a className="btn outline video-popup-external" href={youtubeLink(item)} {...outsideTab}><YouTubeIcon/> Watch on YouTube</a>
    </div>
  </dialog>;
}
