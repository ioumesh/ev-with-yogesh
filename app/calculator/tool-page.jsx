import {Header,Footer} from '../shared';
import {Calculator} from '../calculators';

export const tools=[
  {kind:'range',title:'EV Range Calculator',url:'/calculator/',description:'Estimate kilometres per charge using your battery capacity, consumption and driving conditions.'},
  {kind:'savings',title:'EV vs Petrol Savings Calculator',url:'/calculator/savings/',description:'Compare running costs per kilometre, monthly and five-year savings, and payback.'}
];

export default function ToolPage({kind}){
  const tool=tools.find(item=>item.kind===kind);
  return <><Header/><main className="container interior tools-page">
    <a href="/">← Home</a>
    <h1>{tool.title}</h1>
    <p className="intro">{tool.description}</p>
    <nav className="tabs tool-nav" aria-label="Choose a calculator">{tools.map(item=><a className="btn outline" key={item.kind} aria-current={item.kind===kind?'page':undefined} href={item.url}>{item.title}</a>)}</nav>
    <Calculator kind={kind}/>
  </main><Footer/></>;
}
