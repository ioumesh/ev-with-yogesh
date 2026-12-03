import {channel,instagram} from './content';
import {YouTubeIcon,InstagramIcon} from './icons';

export default function SocialPreviews(){
  return <div className="profile-grid" aria-label="Official social profiles">
    <a className="surface profile" href={channel}><img src="/youtube-avatar.jpg" alt="" width="54" height="54"/><span><strong>EV With Yogesh on YouTube</strong><small>@Evwithyogesh</small></span><YouTubeIcon/></a>
    <a className="surface profile instagram" href={instagram}><img src="/instagram-avatar.jpg" alt="" width="54" height="54"/><span><strong>EV With Yogesh on Instagram</strong><small>@evwithyogesh</small></span><InstagramIcon/></a>
  </div>;
}
