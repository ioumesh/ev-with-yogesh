import {brand,profiles,outsideTab} from '../config/site';
import {YouTubeIcon,InstagramIcon} from './icons';

export default function SocialPreviews(){
  return <div className="profile-grid" aria-label="Official social profiles">
    {profiles.map(({platform,url,handle,image})=>{
      const youtube=platform==='YouTube';
      return <a key={platform} className={'surface profile '+(youtube?'':'instagram')} href={url} {...outsideTab}><img src={image} alt="" width="54" height="54"/><span><strong>{brand} on {platform}</strong><small>{handle}</small></span>{youtube?<YouTubeIcon/>:<InstagramIcon/>}</a>;
    })}
  </div>;
}
