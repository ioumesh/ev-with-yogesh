import {Header,Footer} from '../shared';
import {channel,outsideTab} from '../../config/site';
import Videos from '../videos';
import SocialPreviews from '../social-previews';

export const metadata={title:'Videos & Shorts | EV With Yogesh'};
export default function VideosPage(){
  return <><Header/><main className="container interior">
    <a href="/">← Home</a>
    <h1>Videos &amp; Shorts</h1>
    <p className="intro">Browse range tests, charging advice, ownership reports and buying comparisons from <a className="text-link" href={channel} {...outsideTab}>EV With Yogesh</a>.</p>
    <SocialPreviews/>
    <Videos library/>
  </main><Footer/></>;
}
