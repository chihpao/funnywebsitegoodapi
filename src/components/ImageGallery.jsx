import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

function OpenGallery({ images, initialIndex, onClose }) {
  const dialog = useRef(null);
  const trigger = useRef(document.activeElement);
  const touch = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const step = delta=>setIndex(i=>(i+images.length+delta)%images.length);
  const picture = images[index];
  useEffect(()=>{
    const modal=dialog.current;
    const earlier=trigger.current;
    const overflow=document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow='hidden';
    return ()=>{
      if (modal.open) modal.close();
      document.body.style.overflow=overflow;
      earlier?.focus();
    };
  }, []);
  return (
    <dialog className="tata-gallery" aria-label="TaTa 成長相簿" ref={dialog} onCancel={event=>{event.preventDefault();onClose();}}
      onClick={event=>{if(event.target===event.currentTarget)onClose();}}
      onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();step(event.key==='ArrowLeft'?-1:1);}}}>
      <div className="tata-gallery-frame"
         onTouchStart={e=>{const p=e.touches[0];touch.current=p?{x:p.clientX,y:p.clientY}:null;}}
         onTouchEnd={e=>{const p=e.changedTouches[0],s=touch.current;if(!p||!s)return;const dx=p.clientX-s.x,dy=p.clientY-s.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))step(dx>0?-1:1);touch.current=null;}}>
        <button type="button" aria-label="關閉相簿" onClick={onClose} className="tata-icon tata-gallery-close" autoFocus><X aria-hidden="true" size={20}/></button>
        <img src={picture.img} alt={picture.event}/>
        <div className="tata-gallery-caption">
          <button type="button" aria-label="上一張圖片" onClick={()=>step(-1)} className="tata-icon"><ChevronLeft aria-hidden="true" size={20}/></button>
          <div aria-live="polite"><span className="tata-mono">{picture.year} · {index+1} / {images.length}</span><strong>{picture.event}</strong></div>
          <button type="button" aria-label="下一張圖片" onClick={()=>step(1)} className="tata-icon"><ChevronRight aria-hidden="true" size={20}/></button>
        </div>
      </div>
    </dialog>
  );
}
export default function ImageGallery({ images, initialIndex, isOpen, onClose }) {
  return isOpen ? <OpenGallery images={images} initialIndex={initialIndex} onClose={onClose}/> : null;
}
