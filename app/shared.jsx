import { brand,channel,footer,instagram,links,logo,outsideTab,subscribe } from '../config/site';
import {YouTubeIcon,InstagramIcon} from './icons';

export function Brand() {
  return <a className="brand" href="/"><img className="brand-logo" src={logo.image} width="40" height="40" alt=""/>{brand}</a>;
}
export function Header() {
  return <header><div className="container header"><Brand/><nav aria-label="Main navigation">{links.map(([label,url])=><a key={url} href={url}>{label}</a>)}</nav><div className="actions"><a className="btn outline watch" href={channel} {...outsideTab}><YouTubeIcon/> <span>Watch on YouTube</span></a><a className="btn subscribe" href={subscribe} {...outsideTab}><YouTubeIcon/> Subscribe</a></div></div></header>;
}
export function Footer() {
  const {labels,bio,contact,copyright}=footer;
  return <footer><div className="container footer"><div><Brand/><p>{bio}</p><div className="social"><a href={channel} {...outsideTab}><YouTubeIcon/> YouTube</a><a href={instagram} {...outsideTab}><InstagramIcon/> Instagram</a></div></div><div><h3>Quick Links</h3><ul>{links.map(([,url],i)=><li key={url}><a href={url}>{labels[i]}</a></li>)}</ul></div><div><h3>Ask a Doubt / Connect</h3><p>{contact}</p><a className="btn outline" href={instagram} {...outsideTab}>Ask Yogesh a Question</a><p className="copyright">{copyright}</p></div></div></footer>;
}
