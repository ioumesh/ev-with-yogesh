import {Header,Footer} from '../shared';
import SocialPreviews from '../social-previews';
import {about,brand} from '../../config/site';

export const metadata={
  title:about.pageTitle+' | '+brand,
  description:about.introduction
};

export default function AboutPage(){
  return <><Header/><main className="container interior about-page">
    <a href="/">← Home</a>
    <article className="surface about-story" aria-labelledby="about-title">
      <div className="about-copy">
        <h1 id="about-title">{about.pageTitle}</h1>
        <p className="about-intro">{about.introduction}</p>
        {about.story.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
      </div>
      <figure className="about-portrait"><img src={about.portrait.image} alt={about.portrait.alt} width={about.portrait.width} height={about.portrait.height}/></figure>
    </article>
    <SocialPreviews/>
  </main><Footer/></>;
}
