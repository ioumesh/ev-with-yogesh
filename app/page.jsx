import {Header,Footer} from './shared';
import {StatIcon,YouTubeIcon,InstagramIcon} from './icons';
import {tools} from '../config/calculators';
import {about,checklistPage,hero,stats,channel,instagram,outsideTab} from '../config/site';
import Videos from './videos';
import SocialPreviews from './social-previews';

export default function Home(){
  return <><Header/><main className="container homepage">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy"><span className="eyebrow">{hero.tag}</span><h1 id="hero-title">{hero.headline[0]}<br/>{hero.headline[1]}<br/><em>{hero.headline[2]}</em></h1><p>{hero.description}</p>
      <div className="actions"><a className="btn amber" href="#calculator">Explore EV Calculators</a><a className="btn outline" href={checklistPage.pdf} download>Download Buying Checklist</a></div></div>
      <figure className="hero-photo"><picture><img src={hero.image} alt={hero.alt} fetchPriority="high"/></picture><figcaption><a href={hero.source} {...outsideTab}>{hero.credit}</a><div className="telemetry">{hero.telemetry.map(([value,label])=><span key={label}><strong>{value}</strong>{label}</span>)}</div></figcaption></figure>
    </section>
    <section className="stats-section surface" aria-label="Channel in numbers">
      <div className="stats">{stats.map(({value,label,icon,url})=><div key={label}>{url?<a className="stat-link" href={url} {...(url.startsWith('https:')?outsideTab:{})}><StatIcon kind={icon}/><strong>{value}</strong><span>{label}</span></a>:<><StatIcon kind={icon}/><strong>{value}</strong><span>{label}</span></>}</div>)}</div>
      <div className="stats-social"><a href={channel} {...outsideTab}><YouTubeIcon/> YouTube</a><a href={instagram} {...outsideTab}><InstagramIcon/> Instagram</a></div>
    </section>
    <section id="calculator" className="surface calculator"><h2>EV Calculators</h2><div className="tool-chooser">{tools.map(tool=><a className="surface tool-choice" key={tool.kind} href={tool.url}><h3>{tool.title}</h3><p>{tool.description}</p><span>Open calculator <span aria-hidden="true">→</span></span></a>)}</div></section>
    <section id="videos"><h2>Featured Videos &amp; Shorts</h2><Videos/><SocialPreviews/></section>
    <section className="closing" aria-label="Buying checklist and ownership promises">
      <article className="checklist-card"><span className="eyebrow">Free EV Buying Checklist</span><h2>{checklistPage.title}</h2><p>{checklistPage.banner}</p><a className="btn amber" href={checklistPage.url}>Open Free Checklist</a></article>
      <article id="about" className="surface promises"><h2>{about.title}</h2><p>{about.description}</p><ul>{about.promises.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><a className="btn outline about-link" href={about.url}>About Me</a></article>
    </section>
  </main><Footer/></>;
}
