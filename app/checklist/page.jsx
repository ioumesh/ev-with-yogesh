import {Header,Footer} from '../shared';
import {brand,checklist,checklistPage} from '../../config/site';
import ChecklistShare from './share';

export const metadata={title:checklistPage.title+' | '+brand};
export default function ChecklistPage(){
  return <><Header/><main className="container interior checklist-page">
    <a href="/">← Home</a><h1>{checklistPage.title}</h1><p className="intro">{checklistPage.description}</p>
    <ChecklistShare/>
    <ol className="checklist checklist-grid">{checklist.map(([title,description],i)=><li className="surface" key={title}><input type="checkbox" id={'check-'+i}/><label htmlFor={'check-'+i}><strong>{title}</strong><span>{description}</span></label></li>)}</ol>
  </main><Footer/></>;
}
