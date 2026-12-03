import {Header,Footer} from '../shared';
import {checklist} from '../content';

export default function ChecklistPage(){
  return <><Header/><main className="container interior"><a href="/">← Home</a><h1>15-Point EV Buying Checklist</h1><p className="intro">Take this checklist to the showroom or use it during a used EV inspection.</p><a className="btn amber" href="/ev-buying-checklist.txt" download>Download Buying Checklist</a><ol className="checklist">{checklist.map(([title,description],i)=><li className="surface" key={title}><input type="checkbox" aria-label={title} id={'check-'+i}/><label htmlFor={'check-'+i}><strong>{title}</strong><span>{description}</span></label></li>)}</ol></main><Footer/></>;
}
