import {Header,Footer} from '../shared';
import {brand,instagram,outsideTab,questions} from '../../config/site';

import DeliveryForm from './delivery-form';

export const metadata={title:questions.title+' | '+brand,description:questions.description};

export default function AskPage(){
  const {recipient,endpoint,subject,emailjs}=questions.delivery;
  const useEmailjs=Object.values(emailjs).every(Boolean);
  const enabled=useEmailjs || Boolean(recipient);
  return <><Header/><main className="container interior question-page">
    <a href="/">← Home</a>
    <h1>{questions.title}</h1>
    <p className="intro">{questions.description}</p>
    <DeliveryForm emailjs={useEmailjs?emailjs:null} action={!useEmailjs&&recipient?endpoint+encodeURIComponent(recipient):undefined}>
      {!useEmailjs && recipient && <><input type="hidden" name="_subject" value={subject}/><input type="hidden" name="_template" value="table"/><div hidden aria-hidden="true"><input name="_honey" tabIndex={-1} autoComplete="off"/></div></>}
      <fieldset disabled={!enabled} className="question-fields">
        <legend className="sr-only">Your question</legend>
        <div className="fields">
          <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
          <label>Your email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
          <label className="wide-field">Your question<textarea name="message" required rows={6} minLength={10} maxLength={3000}/></label>
        </div>
        <label className="question-consent">
          <input name="consent" type="checkbox" value="Agreed to send my details and question to Yogesh by email" required/>
          <span>I agree to send my name, email and question through {useEmailjs?'EmailJS':'FormSubmit'} to Yogesh’s Gmail inbox so he can respond.</span>
        </label>
        <button type="submit" className="btn amber">Send question</button>
      </fieldset>
      {!enabled && <p className="question-pending">Email delivery is awaiting setup. You can <a className="text-link" href={instagram} {...outsideTab}>message Yogesh on Instagram</a>.</p>}
    </DeliveryForm>
  </main><Footer/></>;
}
