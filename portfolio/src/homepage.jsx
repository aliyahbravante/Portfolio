import React, { useState, useEffect } from 'react';
import './homepage.css';

const Homepage = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="homepage">
      <nav className="navbar">
        <div className="logo">
          <img src="/profilelogo2.png" alt="Logo" />
        </div>
        <ul className="nav-links">
          <li><a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>About</a></li>
          <li><a href="#skills" onClick={(e) => { e.preventDefault(); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); }}>Skills</a></li>
          <li><a href="#resume" onClick={(e) => { e.preventDefault(); document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' }); }}>Resume</a></li>
          <li><a href="#project" onClick={(e) => { e.preventDefault(); document.getElementById('project')?.scrollIntoView({ behavior: 'smooth' }); }}>Project</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a></li>
        </ul>
        <div className="theme-toggle" onClick={toggleTheme}>
          <div className={`toggle-track ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="toggle-thumb">
              {isDarkMode ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main id="home" className="hero-section">
        <div className="content">
          <p className="greeting">Hello Everyone,</p>
          <h1 className="name">
            I'm <span className="highlight">Aliyah<br/>Bravante</span>
          </h1>
          <h2 className="title">A Mobile Application & Website Developer</h2>
          <p className="description">
            " Specializing in React and modern JavaScript to build clean, high-performing<br/>
            user interfaces."
          </p>
          <button className="cta-button">Contact Me</button>
        </div>

        <div className="image-container">
          <div className="gradient-circle"></div>
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
          <div className="bubble bubble-4"></div>
          <div className="bubble bubble-5"></div>
          <div className="bubble bubble-6"></div>
          <div className="profile-image">
            <img src="/profilepicture.png" alt="Aliyah Bravante" />
          </div>
        </div>
      </main>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-background">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>
        
        <div className="about-container">
          <div className="about-header">
            <h2 className="about-title">ABOUT ME</h2>
            <div className="title-decoration">
              <div className="decoration-triangle left"></div>
              <div className="decoration-line"></div>
              <div className="decoration-triangle right"></div>
            </div>
          </div>

          <div className="about-content-box">
            <div className="about-text">
              <p>
                Hello! I'm <strong>Aliyah Bravante</strong>, an IT undergraduate from Camarines Norte 
                State College who is passionate Mobile App and Website Developer 
                with a background in HTML, CSS, JavaScript, Visual Basic, Java, MySQL, 
                and PHP. Skilled in developing mobile applications and websites using 
                React Vite and React Expo. Throughout my academic journey, and 
                freelance projects, I've specialized in React development and 
                responsive design with a focus on performance optimization, 
                accessibility, and collaborative development. I approach every project 
                with curiosity and attention to detail, aiming to create web experiences 
                that feel effortless to users while being built on solid, scalable 
                foundations.
              </p>
            </div>
          </div>
        </div>
      </section>
   {/* Skills Section */}
   <section id="skills" className="skills-section">
        <div className="skills-background">
          <div className="skill-particle particle-1"></div>
          <div className="skill-particle particle-2"></div>
          <div className="skill-particle particle-3"></div>
          <div className="skill-particle particle-4"></div>
          <div className="skill-particle particle-5"></div>
        </div>

        <div className="skills-container">
          <div className="skills-header">
            <h2 className="skills-title">SKILLS</h2>
            <div className="title-decoration">
              <div className="decoration-triangle left"></div>
              <div className="decoration-line"></div>
              <div className="decoration-triangle right"></div>
            </div>
          </div>

          <div className="skills-grid">
            {/* Programming & Software Development Card */}
            <div className="skill-card">
              <div className="card-border"></div>
              <div className="card-header">
                <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
                <h3 className="card-title">Programming & Software Development</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <span className="skill-name">HTML, CSS, JavaScript</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">React Vite & React Expo</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">VB.NET in Visual Studio</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">MySQL & PHP</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">XAMPP Backend</span>
                  <span className="skill-years">2 years</span>
                </div>
              </div>
            </div>

            {/* Designing & Multimedia Card */}
            <div className="skill-card">
              <div className="card-border"></div>
              <div className="card-header">
                <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <h3 className="card-title">Designing & Multimedia</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <span className="skill-name">UI/UX Design</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Adobe Premiere Pro</span>
                  <span className="skill-years">1 year</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Adobe After Effects</span>
                  <span className="skill-years">1 year</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Autodesk 3ds Max</span>
                  <span className="skill-years">2 years</span>
                </div>
              </div>
            </div>

            {/* Development Tools Card */}
            <div className="skill-card">
              <div className="card-border"></div>
              <div className="card-header">
                <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                </svg>
                <h3 className="card-title">Development Tools</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <span className="skill-name">Visual Studio</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Android Studio</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Apache & XAMPP</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Node.js & Express</span>
                  <span className="skill-years">2 years</span>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Figma & Canva</span>
                  <span className="skill-years">2 years</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/* Resume Section */}
    <section id="resume" className="resume-section">
        <div className="resume-background">
          <div className="resume-particle particle-1"></div>
          <div className="resume-particle particle-2"></div>
          <div className="resume-particle particle-3"></div>
          <div className="resume-particle particle-4"></div>
        </div>

        <div className="resume-container">
          <div className="resume-header">
            <h2 className="resume-title">CURRICULUM VITAE</h2>
            <div className="title-decoration">
              <div className="decoration-triangle left"></div>
              <div className="decoration-line"></div>
              <div className="decoration-triangle right"></div>
            </div>
          </div>

          <div className="resume-content">
            {/* Row 1: Contact Information & Personal Background */}
            <div className="resume-row">
              <div className="resume-section-box resume-small">
                <h3 className="section-heading">Contact Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Address:</span>
                    <span className="info-value">Purok 8 Brgy. Poblacion (Sta. Elena), Sta. Elena, Camarines Norte</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone:</span>
                    <span className="info-value">09755406698</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Email:</span>
                    <span className="info-value">aliyahbravante@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="resume-section-box resume-large">
                <h3 className="section-heading">Personal Background</h3>
                <div className="info-grid two-column">
                  <div className="info-item">
                    <span className="info-label">Date of Birth:</span>
                    <span className="info-value">November 16, 2003</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Place of Birth:</span>
                    <span className="info-value">Sta Elena, Camarines Norte</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Age:</span>
                    <span className="info-value">22</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Sex:</span>
                    <span className="info-value">Female</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Height:</span>
                    <span className="info-value">4'11"</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Weight:</span>
                    <span className="info-value">44kgs</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Civil Status:</span>
                    <span className="info-value">Single</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Citizenship:</span>
                    <span className="info-value">Filipino</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Religion:</span>
                    <span className="info-value">Roman Catholic</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Summary (Full Width) */}
            <div className="resume-section-box">
              <h3 className="section-heading">Summary</h3>
              <p className="section-text">
                An IT undergraduate from Camarines Norte State College with a background in HTML, CSS, JavaScript, Visual Basic, Java, MySQL, and PHP. Skilled in developing mobile applications and websites using React Vite and React Expo. Experienced in creating systems using VB.NET in Visual Studio with a backend powered by XAMPP. Passionate about learning new technologies and building practical, user-friendly applications.
              </p>
            </div>

            {/* Row 3: Educational Background & Technical Skills */}
            <div className="resume-row">
              <div className="resume-section-box resume-small">
                <h3 className="section-heading">Educational Background</h3>
                <div className="education-timeline">
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4 className="timeline-title">Tertiary</h4>
                      <p className="timeline-institution">Camarines Norte State College</p>
                      <p className="timeline-details">BS Information Technology</p>
                      <p className="timeline-year">A.Y. 2021-2026</p>
                      <p className="timeline-location">Daet, Camarines Norte</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4 className="timeline-title">Secondary</h4>
                      <p className="timeline-institution">Maria Aurora Academy</p>
                      <p className="timeline-year">S.Y. 2020-2022 & A.Y. 2016-2020</p>
                      <p className="timeline-location">Sta. Elena, Camarines Norte</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4 className="timeline-title">Primary</h4>
                      <p className="timeline-institution">Sta. Elena Integrated School</p>
                      <p className="timeline-year">A.Y. 2010-2016</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="resume-section-box resume-large">
                <h3 className="section-heading">Technical Skills</h3>
                <div className="skills-categories">
                  <div className="skill-category">
                    <h4 className="category-title">Programming & Software Development</h4>
                    <ul className="skill-list">
                      <li>Capable of developing websites and mobile applications using HTML, CSS, JavaScript, React Vite, and React Expo.</li>
                      <li>Experienced in building systems using VB.NET in Visual Studio with XAMPP as the backend.</li>
                      <li>Capable of creating system database management using MySQL and PHP.</li>
                    </ul>
                  </div>
                  <div className="skill-category">
                    <h4 className="category-title">Designing & Multimedia</h4>
                    <ul className="skill-list">
                      <li>Capable of creating UI/UX designs and prototypes using Figma and Canva.</li>
                      <li>Experienced in editing videos using Adobe Premiere Pro and Adobe After Effects.</li>
                      <li>Capable of creating 3D modeling using Autodesk 3ds Max.</li>
                    </ul>
                  </div>
                  <div className="skill-category">
                    <h4 className="category-title">IoT & Embedded Systems</h4>
                    <ul className="skill-list">
                      <li>Experienced in developing basic IoT projects using Arduino and ESP microcontrollers.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 4: Personal Characteristics (Full Width) */}
            <div className="resume-section-box">
              <h3 className="section-heading">Personal Characteristics</h3>
              <div className="characteristics-grid">
                <div className="characteristic-item">Hardworking and dedicated to accomplishing tasks on time</div>
                <div className="characteristic-item">Fast learner who adapts quickly to new technology</div>
                <div className="characteristic-item">Responsible and dependable for handling assigned work</div>
                <div className="characteristic-item">Detail-oriented with dedication to quality and accuracy</div>
                <div className="characteristic-item">Strong problem-solving and analytical abilities</div>
                <div className="characteristic-item">Capable of working independently or as part of a team</div>
                <div className="characteristic-item">Good communicator with a positive attitude</div>
                <div className="characteristic-item">Highly motivated and eager to consistently develop skills</div>
              </div>
            </div>

            {/* Row 5: Seminars and Certifications */}
            <div className="resume-row">
            <div className="resume-section-box resume-small">
                <h3 className="section-heading">Certifications</h3>
                <div className="certification-item">
                  <h4 className="cert-title">NCII in Computer System Servicing</h4>
                  <p className="cert-date">June 2022</p>
                </div>
              </div>
              <div className="resume-section-box resume-large">
                <h3 className="section-heading">Seminars and Conference Attended</h3>
                <div className="seminar-list">
                  <div className="seminar-item">
                    <h4 className="seminar-title">iKonek - From Scroll to Skill: Empowering Students and Job Seekers through Artificial Intelligence</h4>
                    <p className="seminar-date">March 14, 2025</p>
                    <p className="seminar-venue">Our Lady of Lourdes College</p>
                  </div>
                  <div className="seminar-item">
                    <h4 className="seminar-title">Creatives Seminar Portfolio Making</h4>
                    <p className="seminar-date">March 11, 2025</p>
                    <p className="seminar-venue">Our Lady of Lourdes College</p>
                  </div>
                  <div className="seminar-item">
                    <h4 className="seminar-title">Bicol IT Students Congress (BITSCON) 2024</h4>
                    <p className="seminar-date">April 25-26, 2024</p>
                    <p className="seminar-venue">Camarines Norte State College</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/* Project Section */}
    <section id="project" className="project-section">
        <div className="project-background">
          <div className="project-particle particle-1"></div>
          <div className="project-particle particle-2"></div>
          <div className="project-particle particle-3"></div>
          <div className="project-particle particle-4"></div>
        </div>

        <div className="project-container">
          <div className="project-header">
            <h2 className="project-title">PROJECT</h2>
            <div className="title-decoration">
              <div className="decoration-triangle left"></div>
              <div className="decoration-line"></div>
              <div className="decoration-triangle right"></div>
            </div>
          </div>

          <div className="project-carousel">
            <button className="carousel-arrow arrow-left">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
              </svg>
            </button>

            <div className="project-card-wrapper">
              <div className="project-card">
                <div className="project-image">
                  <div className="image-placeholder"></div>
                </div>
                <div className="project-content">
                  <h3 className="project-category">DATABASE PROJECT</h3>
                  <h4 className="project-name">Pet Supply Inventory System</h4>
                  <p className="project-description">
                    I created a Database POS project that manages pet supply inventory, streamlines transaction processes, and maintains accurate records.
                  </p>
                  <button className="view-button">View</button>
                </div>
              </div>
            </div>

            <button className="carousel-arrow arrow-right">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </button>
          </div>

          <div className="carousel-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-background">
          <div className="contact-particle particle-1"></div>
          <div className="contact-particle particle-2"></div>
          <div className="contact-particle particle-3"></div>
          <div className="contact-particle particle-4"></div>
        </div>

        <div className="contact-container">
          <div className="contact-header">
            <h2 className="contact-title">CONTACT ME</h2>
            <div className="title-decoration">
              <div className="decoration-triangle left"></div>
              <div className="decoration-line"></div>
              <div className="decoration-triangle right"></div>
            </div>
          </div>

          <div className="contact-content">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h3 className="form-heading">Send Me a Message</h3>
              <form className="contact-form" action="https://formsubmit.co/aliyahbravante@gmail.com" method="POST">
                <input type="hidden" name="_subject" value="New Contact Form Submission" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://yourdomain.com/thank-you" />
                
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    placeholder="Your Name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    required 
                    placeholder="Subject"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="6" 
                    required 
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </form>
            </div>

            {/* Social Media Links */}
            <div className="social-wrapper">
              <h3 className="social-heading">Connect With Me</h3>
              
              <div className="social-links">
                <a 
                  href="https://facebook.com/yourprofile" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link facebook"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Facebook</span>
                </a>

                <a 
                  href="https://instagram.com/yourprofile" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link instagram"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span>Instagram</span>
                </a>

                <a 
                  href="https://linkedin.com/in/yourprofile" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link linkedin"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>LinkedIn</span>
                </a>

                <a 
                  href="https://github.com/yourprofile" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link github"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>

              <div className="contact-info">
                <div className="info-card">
                  <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <div>
                    <h4>Email</h4>
                    <p>aliyahbravante@gmail.com</p>
                  </div>
                </div>

                <div className="info-card">
                  <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <div>
                    <h4>Phone</h4>
                    <p>09755406698</p>
                  </div>
                </div>

                <div className="info-card">
                  <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <div>
                    <h4>Location</h4>
                    <p>Sta. Elena, Camarines Norte</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 Aliyah Bravante. All rights reserved.</p>

        </div>
      </footer>
    </div>
  );
};

export default Homepage;