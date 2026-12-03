import './style.css';

export const metadata = {
  title: 'EV With Yogesh | Real-World Indian EV Data',
  description: 'Real-world EV reviews, an EV range and ownership cost calculator, and a free EV buying checklist.'
};
export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
