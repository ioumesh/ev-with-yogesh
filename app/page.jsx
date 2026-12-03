import {Header,Footer} from './shared';
import {tools} from './calculator/tool-page';
import Videos from './videos';
import SocialPreviews from './social-previews';

const stats=[['375K+','Total Views'],['102+','Real-World Videos'],['10,000+ km','Personal EV Driven'],['100%','Unbiased & Owner-Tested']];
const promises=['No paid promotion changes our verdict.','Every number comes from a real car on a real road.','If we don’t know it, we test it before answering.'];

export default function Home(){
  return <><Header/><main className="container homepage">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy"><span className="eyebrow">Real-World Indian EV Data</span><h1 id="hero-title">Real-World EV Reviews.<br/>Real Ownership Data.<br/><em>No Marketing Hype.</em></h1><p>Tested on Indian roads in real heat &amp; traffic. Dashboard readings, OBD battery health checks, and honest ownership costs.</p>
      <div className="actions"><a className="btn amber" href="#calculator">Explore EV Calculators</a><a className="btn outline" href="/ev-buying-checklist.txt" download>Download Buying Checklist</a></div></div>
      <figure className="hero-photo"><picture><img src="/xev.webp" alt="Silver Mahindra XEV 9S driving on a tree-lined road" fetchPriority="high"/></picture><figcaption><a href="https://www.autox.com/reviews/car-reviews/mahindra-xev-9s-first-drive-review-mass-appeal-122427/">Mahindra XEV 9S · Photo by autoX</a><div className="telemetry"><span><strong>10,000+ km</strong>Logged</span><span><strong>Real Range</strong>Tested</span><span><strong>0%</strong>Paid Bias</span></div></figcaption></figure>
    </section>
    <section className="stats surface" aria-label="Channel in numbers">{stats.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section>
    <section id="calculator" className="surface calculator"><h2>EV Calculators</h2><div className="tool-chooser">{tools.map(tool=><a className="surface tool-choice" key={tool.kind} href={tool.url}><h3>{tool.title}</h3><p>{tool.description}</p><span>Open calculator <span aria-hidden="true">→</span></span></a>)}</div></section>
    <section id="videos"><h2>Featured Videos &amp; Shorts</h2><Videos/><SocialPreviews/></section>
    <section className="closing" aria-label="Buying checklist and ownership promises">
      <article className="checklist-card"><span className="eyebrow">Free EV Buying Checklist</span><h2>15 checks before you buy an EV</h2><p>Nayi ya used EV lene ja rahe ho? Showroom jaane se pehle yeh 15-point checklist zaroor check karein. Isme OBD SOH, PDI aur hidden costs cover kiye gaye hain.</p><a className="btn amber" href="/checklist/">Open Free Checklist</a></article>
      <article id="about" className="surface promises"><h2>Why Trust Yogesh?</h2><p>Yogesh is an EV owner who shares hands-on testing and ownership data from Indian roads.</p><ul>{promises.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></article>
    </section>
  </main><Footer/></>;
}
