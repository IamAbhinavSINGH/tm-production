import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Play, Check, Send, Volume2, VolumeX } from 'lucide-react';
import { services, projects, clientLogos, featuredVideos } from '../data/siteData';
import DraggableMarquee from '../components/DraggableMarquee';
import VideoCard from '../components/VideoCard';
import './HomePage.css';

function ShowreelPlayer() {
  const [isMuted, setIsMuted] = useState(true);
  const playerRef = useRef(null);

  useEffect(() => {
    // Load YouTube API if not present
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
    
    const initPlayer = () => {
      playerRef.current = new window.YT.Player('youtube-player', {
        videoId: '9bmHbsuAraw',
        playerVars: {
          autoplay: 1,
          controls: 0,
          mute: 1,
          loop: 1,
          playlist: '9bmHbsuAraw',
          playsinline: 1,
          modestbranding: 1,
          rel: 0,
          disablekb: 1
        },
        events: {
          onReady: (event) => {
            event.target.playVideo();
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (existingCallback) existingCallback();
        initPlayer();
      };
    }
    
    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (playerRef.current && playerRef.current.unMute) {
      if (isMuted) {
        playerRef.current.unMute();
      } else {
        playerRef.current.mute();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="showreel-video showreel-poster" style={{ position: 'relative', overflow: 'hidden' }}>
      <div id="youtube-player" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
      <div className="showreel-poster-shade" />
      
      <button 
        className="mute-toggle-btn" 
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        style={{
          position: 'absolute',
          bottom: '22px',
          right: '22px',
          zIndex: 10,
          background: 'rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          cursor: 'pointer',
          backdropFilter: 'blur(4px)',
          transition: 'background 0.3s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.7)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.4)'}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      
      <a className="showreel-play-link" href="https://youtu.be/9bmHbsuAraw?si=3lPG_00A2M4w1W5P" target="_blank" rel="noreferrer" style={{ zIndex: 10 }}>
        <span className="play"><Play size={16} fill="currentColor"/></span> Watch on YouTube <ArrowUpRight size={18}/>
      </a>
    </div>
  );
}

export default function HomePage({ go, onNavigate, sent, setSent, submit }) {
  const buildPhrases = [
    { prefix: 'We build', text: 'stories' }, 
    { prefix: 'We build', text: 'memories' }, 
    { prefix: 'We build', text: 'trust' }, 
    { prefix: 'We are', text: 'TM Production' }
  ];
  
  const [phraseIndex, setPhraseIndex] = React.useState(0); 
  const [typedPhrase, setTypedPhrase] = React.useState(''); 
  const [isDeleting, setIsDeleting] = React.useState(false);
  
  React.useEffect(() => { 
    const phrase = buildPhrases[phraseIndex].text; 
    const complete = typedPhrase === phrase; 
    const empty = typedPhrase === ''; 
    const delay = complete ? 1450 : empty && isDeleting ? 250 : isDeleting ? 48 : 92; 
    
    const timer = window.setTimeout(() => { 
      if (!isDeleting && !complete) {
        setTypedPhrase(phrase.slice(0, typedPhrase.length + 1));
      } else if (!isDeleting && complete) {
        setIsDeleting(true); 
      } else if (isDeleting && !empty) {
        setTypedPhrase(phrase.slice(0, typedPhrase.length - 1)); 
      } else { 
        setIsDeleting(false); 
        setPhraseIndex(index => (index + 1) % buildPhrases.length); 
      } 
    }, delay); 
    
    return () => window.clearTimeout(timer); 
  }, [phraseIndex, typedPhrase, isDeleting]);

  return (
    <>
      <section className="hero section-pad">
        <div className="hero-copy">
          <h1>
            <span>{buildPhrases[phraseIndex].prefix}</span><br/>
            <em>
              <span className="typing-slot">
                <span className="typing-phrase">{typedPhrase}</span>
                <span className="typing-cursor" aria-hidden="true"/>
              </span>
            </em>
          </h1>
          <div className="hero-actions">
            <button className="button primary" onClick={() => go('#work')}>Explore our work <ArrowUpRight size={18}/></button>
          </div>
        </div>
        <div className="hero-art hero-showreel">
          <ShowreelPlayer />
        </div>
      </section>

      <section className="client-marquee section-pad">
        <div className="client-marquee-heading">
          <div>
            <div className="eyebrow"><span className="dot"/> Trusted by</div>
            <h2>Brands with<br/><em>something to say.</em></h2>
          </div>
          <p>From purpose-led organisations to ambitious brands, we make the work people remember.</p>
        </div>
        
        <DraggableMarquee speed={1.5}>
          {clientLogos.map((client, i) => (
            <div className="client-card" key={`client-${client.name}-${i}`}>
              <img src={client.image} alt={client.name} />
              <span className="client-card-name">{client.name}</span>
            </div>
          ))}
        </DraggableMarquee>
      </section>

      <section id="work" className="section-pad work">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Selected work</div>
            <h2>Proof of <em>possibility.</em></h2>
          </div>
          <a className="arrow-link" href="/work" onClick={event => { event.preventDefault(); onNavigate('/work'); }}>
            View all projects <ArrowUpRight size={18}/>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article 
              className={`project ${project.span || ''}`} 
              key={project.title}
              onClick={() => onNavigate('/work')}
              style={{ cursor: 'pointer' }}
            >
              <img src={project.image} alt={project.title}/>
              <div className="project-overlay">
                <div>
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                </div>
                <button aria-label={`View ${project.title}`}><ArrowUpRight size={20}/></button>
              </div>
              <span className="project-number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="services section-pad">
        <div className="services-intro">
          <div className="eyebrow">What we do</div>
          <h2>Everything<br/>your story<br/><em>needs.</em></h2>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <a 
              className="service-row" 
              key={service.title} 
              href={service.link} 
              target="_blank" 
              rel="noreferrer"
              style={{ textDecoration: 'none', display: 'grid' }}
            >
              <span>0{index + 1}</span>
              <h3>{service.title}</h3>
              <ArrowUpRight size={20}/>
            </a>
          ))}
        </div>
      </section>

      <section className="testimonials section-pad">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="dot"/> Film &amp; Video</div>
            <h2>Stories in<br/><em>motion.</em></h2>
          </div>
          <p>From high-impact commercials to campus films, we make the work people remember.</p>
        </div>
        <div className="testimonial-video-grid">
          {featuredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="contact-heading">
          <div className="eyebrow">Have a story in mind?</div>
          <h2>Let's make<br/><em>something matter.</em></h2>
          <p>Tell us a little about what you're building. We’ll bring the coffee and the first ideas.</p>
          <div className="contact-details">
            <a href="mailto:team@tmproduction.in">team@tmproduction.in</a>
            <span>+91 79824 21772</span>
          </div>
        </div>
        <form onSubmit={submit} className="contact-form">
          {sent ? (
            <div className="success">
              <div className="success-icon"><Check/></div>
              <h3>Message received.</h3>
              <p>We'll be in touch soon with a few first thoughts.</p>
              <button type="button" className="arrow-link" onClick={() => setSent(false)}>
                Send another <ArrowUpRight size={17}/>
              </button>
            </div>
          ) : (
            <>
              <label>Name<input required placeholder="Your name" /></label>
              <label>Email<input required type="email" placeholder="you@company.com" /></label>
              <label>What are we making?<textarea required placeholder="A campaign, a film, a whole new world..." rows="4"/></label>
              <button className="button primary submit" type="submit">
                Send enquiry <Send size={16}/>
              </button>
            </>
          )}
        </form>
      </section>
    </>
  );
}
