import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Play, Menu, X } from 'lucide-react';
import './styles.css';
import { BASE, normalizePath } from './utils/paths';
import Logo from './components/Logo';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WorkPage from './pages/WorkPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

function openEnquiryEmail(event, setSent) {
  event.preventDefault();
  event.stopPropagation();
  const fields = [...event.target.querySelectorAll('input, textarea')];
  const name = fields[0]?.value || 'Website visitor';
  const email = fields[1]?.value || 'Not provided';
  const message = fields[2]?.value || 'No message provided';
  const subject = `New enquiry from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\nEnquiry:\n${message}`;
  window.location.href = `mailto:team@tmproduction.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setSent(true);
}

function App() {
  const [menu, setMenu] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sent, setSent] = useState(false);
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [isScrolled, setIsScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const submit = event => openEnquiryEmail(event, setSent);
  
  useEffect(() => { 
    const handler = event => { 
      if (event.target instanceof HTMLFormElement && event.target.classList.contains('contact-form')) 
        openEnquiryEmail(event, setSent); 
    }; 
    document.addEventListener('submit', handler, true); 
    return () => document.removeEventListener('submit', handler, true); 
  }, []);
  
  const navigate = nextPath => { 
    setMenu(false); 
    const cleanTarget = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    const fullPath = `${BASE}${cleanTarget}`;
    const nextUrl = new URL(fullPath, window.location.origin); 
    window.history.pushState({}, '', `${nextUrl.pathname}${nextUrl.hash}`); 
    setPath(normalizePath(nextUrl.pathname)); 
    window.requestAnimationFrame(() => { 
      const target = nextUrl.hash ? document.querySelector(nextUrl.hash) : null; 
      window.scrollTo({ top: target ? target.offsetTop - 88 : 0, behavior: 'smooth' }); 
    }); 
  };
  
  const go = id => { 
    setMenu(false); 
    if (id === '#about') return navigate('/about'); 
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }); 
  };
  
  useEffect(() => { 
    const onPop = () => setPath(normalizePath(window.location.pathname)); 
    window.addEventListener('popstate', onPop); 
    return () => window.removeEventListener('popstate', onPop); 
  }, []);
  
  useEffect(() => { 
    const elements = [...document.querySelectorAll('main section, main .project, main .services-page-row, main .team-grid article, main .contact-form, main .footer-top')]; 
    elements.forEach((element, index) => { 
      element.classList.add('reveal'); 
      element.style.setProperty('--delay', `${Math.min(index * 45, 360)}ms`); 
    }); 
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting)), { threshold: .12, rootMargin: '-5% 0px -8% 0px' }); 
    elements.forEach(element => observer.observe(element)); 
    return () => observer.disconnect(); 
  }, [path]);
  
  useEffect(() => { 
    const reel = document.querySelector('.photo-reel'); 
    const track = document.querySelector('.photo-reel-track'); 
    if (!reel || !track) return; 
    let frame; 
    const updateFocus = () => { 
      const center = reel.getBoundingClientRect().left + reel.clientWidth / 2; 
      track.querySelectorAll('.photo-reel-card').forEach(card => { 
        const box = card.getBoundingClientRect(); 
        const distance = Math.abs((box.left + box.width / 2) - center); 
        card.style.setProperty('--photo-scale', Math.max(.76, 1.12 - distance / 720).toFixed(3)); 
        card.classList.toggle('is-center', distance < box.width * .72); 
      }); 
      frame = window.requestAnimationFrame(updateFocus); 
    }; 
    updateFocus(); 
    return () => window.cancelAnimationFrame(frame); 
  }, [path]);



  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY) {
          setNavHidden(true);
        } else {
          setNavHidden(false);
        }
      } else {
        setNavHidden(false);
      }
      
      lastScrollY = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const isHome = path === '/' || path === '';
  
  return (
    <div id="top">
      <header className={`nav ${isScrolled ? 'scrolled' : ''} ${menu ? 'menu-open' : ''} ${navHidden ? 'nav-hidden' : ''}`}>
        <Logo onNavigate={navigate} />
        <nav className={menu ? 'open' : ''}>
          <button onClick={() => navigate('/services')}>Services</button>
          <button onClick={() => navigate('/work')}>Work</button>
          <button onClick={() => navigate('/about')}>About</button>
          <button onClick={() => navigate('/contact')}>Contact</button>
        </nav>
        <div className="nav-actions">
          <button className="nav-cta" onClick={() => window.location.href='mailto:team@tmproduction.in'}>
            Hire Us
          </button>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      
      <main key={path}>
        {isHome ? <HomePage go={go} onNavigate={navigate} sent={sent} setSent={setSent} submit={submit} /> : 
         path === '/about' ? <AboutPage onNavigate={navigate} /> : 
         path === '/work' ? <WorkPage onNavigate={navigate} /> : 
         path === '/services' ? <ServicesPage onNavigate={navigate} /> : 
         <ContactPage onNavigate={navigate} />}
      </main>
      
      <footer className="site-footer">
        <div className="footer-top section-pad">
          <div className="footer-cta">
            <div className="eyebrow">Ready when you are</div>
            <h2>Your next big<br/><span>idea starts here.</span></h2>
            <p>We’re ready to turn ideas into reality.<br/>Reach out now.</p>
          </div>
          <div className="footer-info">
            <div>
              <h3>Pages</h3>
              <button onClick={() => navigate('/')}>Home</button>
              <button onClick={() => navigate('/services')}>Services</button>
              <button onClick={() => navigate('/work')}>Work</button>
              <button onClick={() => navigate('/about')}>About</button>
              <button onClick={() => navigate('/contact')}>Contact</button>
            </div>
            <div>
              <h3>Address and contact</h3>
              <p>Main Street, Lajpat Nagar,<br/>New Delhi, India</p>
              <a href="mailto:team@tmproduction.in">team@tmproduction.in</a>
              <a href="tel:+917982421772">+91 79824 21772</a>
            </div>
          </div>
        </div>
        <div className="footer-wordmark" aria-label="TM Production">TM<span> PRODUCTION</span></div>
        <div className="footer-bottom section-pad">
          <Logo onNavigate={navigate}/>
          <span>© 2024 TM Production. Made with intent.</span>
          <div className="socials">
            <a href="#top" aria-label="Instagram">IG</a>
            <a href="#top" aria-label="LinkedIn">IN</a>
            <a href="#top" aria-label="Youtube">YT</a>
          </div>
        </div>
      </footer>
      
      {playing && (
        <div className="modal" onClick={() => setPlaying(false)}>
          <div className="modal-card" onClick={event => event.stopPropagation()}>
            <button className="close" onClick={() => setPlaying(false)}><X/></button>
            <div className="video-placeholder">
              <Play size={38} fill="white"/>
              <span>TM Production Showreel</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
