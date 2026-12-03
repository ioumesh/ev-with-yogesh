import { channel, links, subscribe } from './content';

export function Brand() {
  return <a className="brand" href="/"><span className="bolt" aria-hidden="true">ϟ</span>EV With Yogesh</a>;
}
export function Header() {
  return <header><div className="container header"><Brand/><nav aria-label="Main navigation">{links.map(([label,url])=><a key={url} href={url}>{label}</a>)}</nav><div className="actions"><a className="btn outline watch" href={channel}><span aria-hidden="true">⊙</span> Watch on YouTube</a><a className="btn amber" href={subscribe}>Subscribe</a></div></div></header>;
}
export function Footer() {
  const labels = ['Home','EV Range & Savings Calculator','Videos & Shorts Library','EV Buying Checklist','About Me'];
  return <footer><div className="container footer"><div><Brand/><p>India’s honest EV testing &amp; ownership hub. Real dashboard numbers, battery engineering, and practical buying advice in simple language.</p><div className="social"><a href={channel} aria-label="YouTube">▶ YouTube</a><a href={channel+'/about'} aria-label="Find Instagram on Yogesh’s channel profile">◎ Instagram</a></div></div><div><h3>Quick Links</h3><ul>{links.map(([,url],i)=><li key={url}><a href={url}>{labels[i]}</a></li>)}</ul></div><div><h3>Ask a Doubt / Connect</h3><p>Confused between two EVs or worried about battery health? Drop your question for our next video.</p><a className="btn outline" href={channel+'/community'}>Ask Yogesh a Question</a><p className="copyright">© 2026 EV With Yogesh. Drive Electric. Drive Smart. Drive With Real Data.</p></div></div></footer>;
}
