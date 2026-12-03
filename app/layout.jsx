import './style.css';

export {metadata} from '../config/site';
export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
