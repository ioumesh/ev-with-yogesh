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
    {kind==='savings' && <section className="savings-faq"><h2>Frequently asked questions</h2>
      <div className="surface">
        <details><summary>What does it cost to run an electric scooter per kilometre?</summary><p>At 30 Wh/km and ₹8/kWh, electricity costs about ₹0.27 per kilometre with 90% charging efficiency. The calculator adds the servicing cost you enter.</p></details>
        <details><summary>What if I only drive 20 km a day?</summary><p>Enter 20 km and your actual driving days. With fewer kilometres, there is less fuel spending to replace, so recovering a higher EV purchase price usually takes longer.</p></details>
        <details><summary>How can I include a future battery replacement?</summary><p>Divide the expected out-of-pocket replacement cost by the kilometres you expect to cover over that period, then add that amount to EV servicing per kilometre.</p></details>
      </div>
    </section>}
  </main><Footer/></>;
}
