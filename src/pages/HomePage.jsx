import './cat-entry.css';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Expand, Sparkles, Dice5, BookOpen } from 'lucide-react';
import ImageGallery from '../components/ImageGallery';
import project01 from '../assets/project01.jpg';
import project02 from '../assets/project02.jpg';
import project03 from '../assets/project03.jpg';
import tataTime01 from '../assets/tataTime01.jpg';
import tataTime02 from '../assets/tataTime02.jpg';
import tataTime03 from '../assets/tataTime03.jpg';
import tataTime05 from '../assets/tataTime05.jpg';
import tataTime06 from '../assets/tataTime06.jpg';

const photos = [
  ['center', 'center'],
  ['top', '5% 50%'],
  ['50% 30%', '70% center'],
  ['100% 80%', '1% center'],
  ['100% 40%', '7% center'],
  ['center', '80% center'],
  ['50% 30%', '55% center'],
  ['60% 100%', 'center'],
  ['80% 60%', '15% center'],
  ['80% 60%', '75% center'],
].map(([desktop, phone], i) => ({ desktop, phone, src: import.meta.env.BASE_URL + 'tata' + String(i + 1).padStart(2, '0') + '.jpg' }));

const chapters = [
  { to: '/fun', title: '隨機樂趣', text: '抽張梗圖，或看看別人家的貓狗。', icon: Dice5, tone: 'rose' },
  { to: '/aiagent', title: 'AI 智能助手', text: '有什麼想聊的？把問題丟給小幫手。', icon: Sparkles, tone: 'sage' },
  { to: '/interactive', title: '互動頁面', text: '看看站長寫的一篇自我介紹。', icon: BookOpen, tone: 'yellow' },
];

const projects = [
  { title: '一個大坑', label:'NOTION', img: project01, href:'https://chihpao.notion.site/120daaa899518090a0e8ffef49017ccc' },
  { title: '我的生活', label:'INSTAGRAM', img: project02, href:'https://www.instagram.com/bobbie__moel' },
  { title: '我的專案', label:'GITHUB', img: project03, href:'https://github.com/chihpao?tab=repositories' },
];

const timeline = [
  { year: 2021, event: '從紙箱出生', img: tataTime01 },
  { year: 2022, event: '開始在筆電旁睡覺', img: tataTime02 },
  { year: 2023, event: '電腦椅也被占據了', img: tataTime03 },
  { year: 2024, event: '隨時準備偷襲媽咪', img: tataTime05 },
  { year: 2025, event: '回眸一看百媚生', img: tataTime06 },
];

const number = n => String(n).padStart(2, '0');

function Hero() {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const step = delta => setIndex(i => (i + photos.length + delta) % photos.length);
  const photo = photos[index];
  const keys = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  const followPhoto = event => {
    if (event.pointerType !== 'mouse') return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    surface.style.setProperty('--photo-tilt', ((event.clientX - bounds.left) / bounds.width - .5) * 7 + 'deg');
  };
  const resetPhoto = event => event.currentTarget.style.removeProperty('--photo-tilt');
  const swipe = event => {
    const end = event.changedTouches[0];
    if (!touch.current || !end) return;
    const dx = end.clientX - touch.current.x;
    const dy = end.clientY - touch.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? -1 : 1);
    touch.current = null;
  };
  return (
    <section className="tata-hero tata-wrap" aria-labelledby="home-title">
      <div className="tata-hero-copy">
        <p className="tata-kicker"><span>TA TA FILES</span><span>VOL. 01</span></p>
        <h1 id="home-title">一隻貓，<br/>一堆好玩的<span className="tata-punctuation">。</span></h1>
        <p className="tata-hero-lede">TaTa 睡牠的，我們玩我們的。想看照片、隨手抽張梗圖，還是找 AI 聊聊，都可以。</p>
        <div className="tata-hero-actions">
          <Link className="tata-button tata-button-primary" to="/fun">開始隨機玩 <ArrowRight aria-hidden="true" size={18}/></Link>
          <a className="tata-button tata-button-outline" href="#tata">認識 TaTa <ArrowDown aria-hidden="true" size={18}/></a>
        </div>
      </div>
      <figure className="tata-hero-photo" aria-label="TaTa 照片輪播" onKeyDown={keys}>
        <div className="tata-cover" onPointerMove={followPhoto} onPointerLeave={resetPhoto} onTouchStart={event => { const point=event.touches[0]; touch.current=point ? { x:point.clientX, y:point.clientY } : null; }} onTouchEnd={swipe} onTouchCancel={()=>{touch.current=null;}}>
          <img key={photo.src} src={photo.src} alt={'TaTa 相簿照片 ' + (index + 1)} style={{ '--crop-wide':photo.desktop, '--crop-phone':photo.phone }} fetchpriority={index === 0 ? 'high' : 'auto'} decoding="async"/>
          <svg key={index} className="cat-print" viewBox="0 0 132 112" aria-hidden="true">
            <path d="M10 102 1 31 103 3l23 75z" fill="#b04934"/>
            <path d="M25 42 21 20l25 14q19-8 38 1l19-11-2 27q17 25-9 40-30 15-55-1-24-14-12-48Z" fill="#f9edce" stroke="#30241a" strokeWidth="2"/>
            <path d="M42 62q7-5 13 0m22 0q7-5 13 0m-26 8 3 3 3-3m-37 3-12-3m72 3 12-3" fill="none" stroke="#30241a" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>
        <figcaption className="tata-cover-caption">
          <div><span className="tata-mono" aria-live="polite">{number(index + 1)} / {number(photos.length)}</span><span className="tata-cover-label">TaTa 相簿</span></div>
          <div className="tata-cover-controls">
            <button type="button" className="tata-icon" aria-label="上一張 TaTa 照片" onClick={()=>step(-1)}><ChevronLeft aria-hidden="true" size={20}/></button>
            <button type="button" className="tata-icon" aria-label="下一張 TaTa 照片" onClick={()=>step(1)}><ChevronRight aria-hidden="true" size={20}/></button>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}

function SectionTitle({ id, num, label, title, sub }) {
  return <div className="tata-section-head"><div className="tata-section-index"><span>{num}</span> {label}</div><h2 id={id}>{title}</h2>{sub && <p>{sub}</p>}</div>;
}

export default function HomePage() {
  const [activePhoto, setActivePhoto] = useState(null);
  return (
    <main className="tata-home" id="site-main">
      <Hero/>
      <section className="tata-wrap tata-section" aria-labelledby="chapter-title">
        <SectionTitle id="chapter-title" num="01" label="PLAY TIME" title="想先玩什麼？"/>
        <div className="tata-chapters">
          {chapters.map(({to,title,text,icon:Icon,tone})=>
            <Link key={to} to={to} className={'tata-chapter tata-tone-'+tone}>
              <span className="tata-chapter-icon"><Icon size={25} aria-hidden="true"/></span>
              <span className="tata-chapter-copy"><strong>{title}</strong><span>{text}</span></span>
              <ArrowUpRight size={19} aria-hidden="true" className="tata-chapter-arrow"/>
            </Link>)}
        </div>
      </section>
      <section className="tata-wrap tata-section" id="tata" aria-labelledby="timeline-title">
        <SectionTitle id="timeline-title" num="02" label="THE TA TA FILES" title="TaTa 的成長相簿" sub="從紙箱到占領電腦椅，一年一張。"/>
        <ol className="tata-timeline">
          {timeline.map((item,i)=><li key={item.year}><button type="button" className="tata-timeline-card" onClick={()=>setActivePhoto(i)} aria-label={'開啟 '+item.year+' 年照片：'+item.event}>
            <span className="tata-timeline-photo"><img src={item.img} alt="" loading="lazy" decoding="async"/><span className="tata-expand"><Expand size={15} aria-hidden="true"/></span></span>
            <span className="tata-timeline-date">{item.year}</span><span className="tata-timeline-caption">{item.event}</span>
          </button></li>)}
        </ol>
        <ImageGallery images={timeline} initialIndex={activePhoto ?? 0} isOpen={activePhoto !== null} onClose={()=>setActivePhoto(null)}/>
      </section>
      <section className="tata-wrap tata-section tata-project-section" id="author" aria-labelledby="project-title">
        <SectionTitle id="project-title" num="03" label="OFF THE SITE" title="站長的其他角落"/>
        <div className="tata-projects">
          {projects.map(item=><a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="tata-project">
            <img src={item.img} alt="" loading="lazy" decoding="async"/>
            <div className="tata-project-caption"><div><div className="tata-mono">{item.label}</div><strong>{item.title}</strong></div><ArrowUpRight size={22} aria-hidden="true"/></div>
          </a>)}
        </div>
      </section>
    </main>
  );
}
