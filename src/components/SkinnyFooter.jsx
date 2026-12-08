import { Link } from 'react-router-dom';
export default function SkinnyFooter() {
  return <footer className="tata-footer"><div className="tata-wrap"><Link to="/">Stupid Cat</Link><p>© {new Date().getFullYear()} 小保. All rights reserved.</p></div></footer>;
}
