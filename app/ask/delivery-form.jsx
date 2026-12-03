'use client';

import {useRef,useState} from 'react';

export default function DeliveryForm({emailjs,action,children}){
  const [status,setStatus]=useState('');
  const sending=useRef(false);
  async function submit(event){
    if(!emailjs) return;
    event.preventDefault();
    const form=event.currentTarget;
    if(sending.current || !form.reportValidity()) return;
    sending.current=true;
    setStatus('Sending your question…');
    try {
      const {sendForm}=await import('@emailjs/browser');
      await sendForm(emailjs.serviceId,emailjs.templateId,form,{publicKey:emailjs.publicKey,limitRate:{id:'ev-doubt-form',throttle:10000}});
      form.reset();
      setStatus('Your question was sent.');
    } catch {
      setStatus('Your question could not be sent. Please try again.');
    } finally {
      sending.current=false;
    }
  }
  return <form className="surface question-form" action={action} method="post" onSubmit={submit}>
    {children}
    {status && <p className="question-pending" role="status">{status}</p>}
  </form>;
}
