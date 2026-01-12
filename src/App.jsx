import './App.css'
import Dog from './components/Dog'
import Preloader from './components/Preloader'
import PageTransition from './components/PageTransition'
import CustomCursor from './components/CustomCursor'
import ScrollAnimations from './components/ScrollAnimations'
import { Canvas } from '@react-three/fiber'
import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const titleRef = useRef(null);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  useGSAP(() => {
    if (!isLoading) {
      // Split text animation for the main title
      const title = titleRef.current;
      const chars = title.innerText.split('');
      title.innerHTML = '';
      chars.forEach(char => {
        const span = document.createElement('span');
        span.innerText = char;
        span.style.display = 'inline-block'; // Needed for transform
        title.appendChild(span);
      });

      gsap.from(title.children, {
        y: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power4.out",
        delay: 0.5 // Wait for page transition
      });
    }
  }, [isLoading]);


  return (
    <>
      <Preloader onLoadComplete={handleLoadComplete} />
      
      {!isLoading && (
        <PageTransition>
          <CustomCursor />
          <ScrollAnimations />
          <main>
            <div className="images">
              <img id='tomorrowland' src="/tommorowland.png" alt="" />
              <img id='navy-pier' src="/navy-pier.png" alt="" />
              <img id='msi-chicago' src="/msi-chicago.png" alt="" />
              <img id='phone' src="/phone.png" alt="" />
              <img id='kikk' src="/kikk.png" alt="" />
              <img id='kennedy' src="/kennedy.png" alt="" />
              <img id='opera' src="/opera.png" alt="" />
            </div>
            <Canvas
              id='canvas-elem'
              style={{
                height: "100vh",
                width: "100vw",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 1,
              }} >
              <Dog />
            </Canvas>
            <section id='section-1' >
              <nav>
                <div className="nav-elem">
                  <div style={{ 
                    fontSize: '2rem', 
                    fontFamily: 'Satoshi, Poppins, sans-serif',
                    fontWeight: '800',
                    background: 'linear-gradient(90deg, #ff8c42, #ffd166, #ff6b35)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '1px',
                    textShadow: '0 6px 20px rgba(255,107,53,0.12)'
                  }}>
                    FOXXSTUDIO
                  </div>
                </div>
                <div className="nav-elem">
                  <i className="ri-arrow-right-s-line"></i> Our Show reel
                </div>
                <div className="nav-elem">
                  <i className="ri-menu-3-line"></i>
                </div>
              </nav>
              <div className="middle">
                <div className="left">
                  <h1 ref={titleRef}>CLEVER &nbsp;·&nbsp; BOLD &nbsp;·&nbsp; CODE</h1>
                </div>
                <div className="right"></div>
              </div>
              <div className="bottom">
                <div className="left"></div>
                <div className="right">
                  <p className="reveal-text">
                    Foxx Studio is a visionary collective <br />
                    where creativity meets code. <br />
                    Swift, clever, and always ahead.
                  </p>
                </div>
              </div>
              <div className="first-line"></div>
              <div className="second-line"></div>
            </section>

            <section id='section-about' className="content-section">
                <div className="section-content story-container">
                    <p className="story-text">It started with a pixel...</p>
                    <p className="story-text">Then a polygon.</p>
                    <p className="story-text highlight">Now we build universes.</p>
                    <p className="story-text large-block">
                        Foxx Studio isn't just a dev shop. We are the <br/>
                        <span className="gradient-text">architects of the invisible.</span><br/>
                        We bridge the gap between imagination and <br/>
                        digital reality.
                    </p>
                </div>
            </section>

            <section id='section-services' className="content-section">
                <div className="section-content">
                    <h2 className="reveal-text">Our Arsenal</h2>
                    <div className="services-grid">
                        <div className="service-card reveal-text">
                            <div className="card-number">01</div>
                            <h3>Creative Coding</h3>
                            <p>We speak the language of GPUs. Custom shaders, WebGL, and performance optimization.</p>
                        </div>
                         <div className="service-card reveal-text">
                            <div className="card-number">02</div>
                            <h3>Immersive Design</h3>
                            <p>Interfaces that don't just sit there—they react, breathe, and guide.</p>
                        </div>
                         <div className="service-card reveal-text">
                            <div className="card-number">03</div>
                            <h3>3D Experiences</h3>
                            <p>Bringing high-fidelity 3D assets to the web without compromising speed.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id='section-work' data-scroll-section>
              <div className="titles">
                <div className="section-header">
                    <h2 className="split-text">Selected Work</h2>
                    <p className="work-subtitle reveal-text">Crafting digital experiences that push boundaries</p>
                </div>
                <div img-title="tomorrowland" className="title work-item" data-scroll>
                  <div className="work-meta">
                    <small>2024</small>
                    <span className="work-tag">Interactive</span>
                  </div>
                  <h1 className="split-text">Neon Horizon</h1>
                  <p className="work-description">Immersive festival experience with real-time visuals</p>
                </div>
                <div img-title="navy-pier" className="title work-item" data-scroll>
                  <div className="work-meta">
                    <small>2023</small>
                    <span className="work-tag">WebGL</span>
                  </div>
                  <h1 className="split-text">Cyber Pulse</h1>
                  <p className="work-description">Dynamic data visualization platform</p>
                </div>
                <div img-title="msi-chicago" className="title work-item" data-scroll>
                  <div className="work-meta">
                    <small>2023</small>
                    <span className="work-tag">3D</span>
                  </div>
                  <h1 className="split-text">Neural Network</h1>
                  <p className="work-description">AI-powered interactive installation</p>
                </div>
                <div img-title="phone" className="title work-item" data-scroll>
                  <div className="work-meta">
                    <small>2022</small>
                    <span className="work-tag">AR</span>
                  </div>
                  <h1 className="split-text">Glass Reality</h1>
                  <p className="work-description">Augmented reality storytelling app</p>
                </div>
              </div>
            </section>

            <section id='section-contact' className="content-section">
                 <div className="section-content">
                    <h2 className="reveal-text">Let's Create</h2>
                    <p className="reveal-text">Have a crazy idea? We love crazy.</p>
                    <a href="mailto:hello@foxx.studio" className="contact-link reveal-text">hello@foxx.studio</a>
                </div>
            </section>
            
            <section id='section-footer' className="parallax" data-depth="0.5"></section>
          </main>
        </PageTransition>
      )}
    </>
  )
}

export default App
