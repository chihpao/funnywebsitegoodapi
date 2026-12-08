import { getSafeImageUrl } from '../services/safe-image.js';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cat, Dice5, Dog, Shuffle } from 'lucide-react';
import { useMemes, useCats, useDogs } from '../externalApi/FunApi';

const options = [
  { slug:'memes', title:'隨機梗圖', detail:'來一張意料之外的梗圖。', tone:'rose', Icon:Dice5 },
  { slug:'cats', title:'隨機貓圖', detail:'輪到別人家的小貓出場。', tone:'sage', Icon:Cat },
  { slug:'dogs', title:'隨機狗圖', detail:'換下一組，看看會遇到哪隻狗。', tone:'yellow', Icon:Dog },
];

function FunFrame({ title, subtitle, nested, children }) {
  return <main className="tata-wrap tata-fun" id="site-main">
    {nested && <Link to="/fun" className="tata-back"><ArrowLeft size={16} aria-hidden="true"/> 返回隨機樂趣</Link>}
    <header className="tata-fun-header"><p className="tata-kicker"><span>PLAY TIME</span></p><h1>{title}</h1><p>{subtitle}</p></header>
    {children}
  </main>;
}

export function FunMainPage() {
  return <FunFrame title="隨機樂趣" subtitle="不知道要選什麼？先挑一種，剩下的交給運氣。">
    <div className="tata-fun-cards">
      {options.map(({slug,title,detail,tone,Icon})=><Link key={slug} to={'/fun/'+slug} className={'tata-fun-card tata-tone-'+tone}>
        <span className="tata-chapter-icon"><Icon size={24} aria-hidden="true"/></span><span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight aria-hidden="true" size={19} className="tata-chapter-arrow"/>
      </Link>)}
    </div>
  </FunFrame>;
}

function ResultImage({ src, alt, lazy=false }) {
  const [broken,setBroken] = useState(false);
  if (!src || broken) return <span>這張圖沒有載入，換一張試試。</span>;
  return <img src={src} alt={alt} decoding="async" loading={lazy?'lazy':'eager'} onError={()=>setBroken(true)}/>;
}

export function MemesPage() {
  const { memes, displayedMemes, currentMemeIndex, memeLoading, error, reloadMemes, isGenerating, getAnotherMeme, previous, next } = useMemes();
  const meme = currentMemeIndex >= 0 ? memes[displayedMemes[currentMemeIndex]] : null;
  const hasFresh = displayedMemes.length < memes.length;
  return <FunFrame nested title="隨機梗圖" subtitle="每次抽一張，也可以翻回前面看過的內容。">
    <section className="tata-result" aria-label="抽圖結果" aria-busy={memeLoading}>
      <div className="tata-result-toolbar">
        <button type="button" className="tata-icon" onClick={previous} aria-label="上一張梗圖" disabled={currentMemeIndex <= 0}><ArrowLeft size={18} aria-hidden="true"/></button>
        <button type="button" className="tata-button tata-button-primary" onClick={error||!memes.length?reloadMemes:getAnotherMeme} disabled={memeLoading||isGenerating||(!hasFresh&&!!memes.length&&!error)}><Shuffle size={17} aria-hidden="true"/>{error||(!memeLoading&&!memes.length)?'重新載入':'抽一張'}</button>
        <button type="button" className="tata-icon" onClick={next} aria-label="下一張梗圖" disabled={currentMemeIndex >= displayedMemes.length-1}><ArrowRight size={18} aria-hidden="true"/></button>
        <span className="tata-mono" aria-live="polite">{currentMemeIndex+1} / {displayedMemes.length}</span>
      </div>
      <div className="tata-result-stage" aria-live="polite">
        {memeLoading ? <p className="tata-result-status">正在載入梗圖…</p> : error || !memes.length ? <p className="tata-result-status">梗圖服務暫時沒有回傳內容，可以重試。</p> : meme ? <ResultImage key={meme.src} src={meme.src} alt={meme.title || '隨機梗圖'}/> : <p className="tata-result-status">按「抽一張」開始。</p>}
      </div>
      {!!memes.length && !hasFresh && <p className="tata-result-status">這批梗圖都看完了，可以翻看前面的結果。</p>}
    </section>
  </FunFrame>;
}

function AnimalPage({ kind, images, loading, error, reload }) {
  const isCat=kind==='貓';
  return <FunFrame nested title={'隨機'+kind+'圖'} subtitle={isCat ? '再看一組，你可能會遇到不同的貓。' : '每隻狗都有自己的表情，換一組看看。'}>
    <section className="tata-result" aria-label={kind+'圖結果'} aria-busy={loading}>
      <div className="tata-result-toolbar">
        <button type="button" className="tata-button tata-button-primary" onClick={reload} disabled={loading}><Shuffle size={17} aria-hidden="true"/>{error?'重新載入':isCat?'更多貓貓':'更多狗狗'}</button>
      </div>
      {loading ? <p className="tata-result-status" role="status">照片載入中…</p> : error || !images.length ? <p className="tata-result-status" role="status">照片服務暫時沒有回傳內容，可以重試。</p> :
        <div aria-live="polite" className="tata-animals">{images.slice(0,12).map((src,i)=><div key={src+'-'+i} className="tata-animal"><ResultImage src={src} alt={kind+'照片 '+(i+1)} lazy={i>2}/></div>)}</div>}
    </section>
  </FunFrame>;
}
export function CatsPage() {
  const { catImages, loading, error, loadCatImages }=useCats();
  const imgs=catImages.map(x => getSafeImageUrl(x?.url)).filter(Boolean);
  return <AnimalPage kind="貓" images={imgs} loading={loading} error={error} reload={loadCatImages}/>;
}
export function DogsPage() {
  const { dogImages, loading, error, loadDogImages }=useDogs();
  const imgs=dogImages.map(getSafeImageUrl).filter(Boolean);
  return <AnimalPage kind="狗" images={imgs} loading={loading} error={error} reload={loadDogImages}/>;
}
export default FunMainPage;
