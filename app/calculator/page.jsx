import {Header,Footer} from '../shared';
import {Calculator} from '../calculators';

export default function CalculatorPage(){
  return <><Header/><main className="container interior"><a href="/">← Home</a><h1>EV Range &amp; Ownership Cost Calculator</h1><p className="intro">Estimate how far you can drive and compare five years of EV and fuel vehicle ownership using your own numbers.</p><section className="surface calculator"><Calculator full/></section></main><Footer/></>;
}
