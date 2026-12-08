import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import SkinnyFooter from './components/SkinnyFooter';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import FunComponent, { MemesPage, CatsPage, DogsPage } from './pages/FunComponent';
import InteractiveComponent from './pages/InteractiveComponent';
import AppChatbot from './pages/chatbotpage';
import './styles/tata-editorial.css';

function PagePosition() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash === '#tata' || hash === '#author') {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
  return <BrowserRouter basename={basename}>
    <PagePosition/>
    <div className="tata-site">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aiagent" element={<AppChatbot />} />
        <Route path="/fun" element={<FunComponent />} />
        <Route path="/fun/memes" element={<MemesPage />} />
        <Route path="/fun/cats" element={<CatsPage />} />
        <Route path="/fun/dogs" element={<DogsPage />} />
        <Route path="/interactive" element={<InteractiveComponent />} />
      </Routes>
      <ScrollToTop/>
      <SkinnyFooter/>
    </div>
  </BrowserRouter>;
}
