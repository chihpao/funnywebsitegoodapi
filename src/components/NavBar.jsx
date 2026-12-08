import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const routes = [
  ['隨機樂趣', '/fun'],
  ['AI 智能助手', '/aiagent'],
  ['互動頁面', '/interactive'],
];
const authorLinks = [
  ['Spotify', 'https://open.spotify.com/show/2gMSpNkgeKlE2Nyu8Ru4gw?si=17941dfb650a48eb&nd=1&dlsi=01d417b7b6bc4472'],
  ['Notion', 'https://chihpao.notion.site/'],
  ['Instagram', 'https://www.instagram.com/bobbie__moel'],
  ['LinkedIn', 'https://www.linkedin.com/in/chihpao-chang-1745a423a/'],
  ['Facebook', 'https://www.facebook.com/chihpaoo/?locale=zh_TW'],
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const author = useRef(null);
  const nav = useRef(null);
  const location = useLocation();

  useEffect(()=>{
    setOpen(false);
    if (author.current) author.current.open = false;
  }, [location.pathname, location.search]);

  useEffect(()=>{
    const dismiss = event => {
      if (event.key !== 'Escape') return;
      if (author.current?.open) {
        author.current.open = false;
        author.current.querySelector('summary')?.focus();
      } else if (open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = event => {
      if (author.current?.open && !author.current.contains(event.target)) author.current.open = false;
      if (open && !nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return ()=>{
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <header className="tata-header">
      <nav className="tata-wrap tata-nav" aria-label="主選單" ref={nav}>
        <Link to="/" className="tata-brand" aria-label="Stupid Cat 首頁" onClick={()=>setOpen(false)}>
          <img src={import.meta.env.BASE_URL + 'NavBarCat01.png'} width="36" height="36" alt=""/><span>Stupid Cat</span>
        </Link>
        <button ref={menuButton} type="button" className="tata-icon tata-nav-toggle" aria-label={open?'關閉選單':'開啟選單'} aria-controls="tata-nav-links" aria-expanded={open} onClick={()=>setOpen(o=>!o)}>
          {open ? <X size={23} aria-hidden="true"/> : <Menu size={23} aria-hidden="true"/>}
        </button>
        <div id="tata-nav-links" className={'tata-nav-links'+(open?' is-open':'')}>
          {routes.map(([name,to])=><NavLink key={to} to={to} onClick={()=>setOpen(false)}>{name}</NavLink>)}
          <details ref={author} className="tata-author">
            <summary>關於作者 <ChevronDown size={15} aria-hidden="true"/></summary>
            <div className="tata-author-links">
              {authorLinks.map(([name,href])=><a href={href} key={name} target="_blank" rel="noopener noreferrer" onClick={()=>{author.current.open=false;setOpen(false);}}>{name}<ArrowUpRight size={15} aria-hidden="true"/></a>)}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
