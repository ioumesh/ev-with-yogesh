export function YouTubeIcon(){
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.2-2.2C18.9 4.5 12 4.5 12 4.5s-6.9 0-8.8.5A3 3 0 0 0 1 7.2 32 32 0 0 0 1 17a3 3 0 0 0 2.2 2.2c1.9.5 8.8.5 8.8.5s6.9 0 8.8-.5A3 3 0 0 0 23 17a32 32 0 0 0 0-9.8ZM10 15.4V8.7l5.8 3.4L10 15.4Z"/></svg>;
}
export function InstagramIcon(){
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>;
}

export function StatIcon({kind}){
  if(kind==='youtube') return <YouTubeIcon/>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind==='play' ? <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/></> : kind==='distance' ? <><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h8"/></> : <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>}
  </svg>;
}
