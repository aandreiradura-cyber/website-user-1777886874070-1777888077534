import { useState } from 'react';
import Head from 'next/head';

export default function TADentist() {
  const [activeTab, setActiveTab] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const services = [
    {
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with our advanced cosmetic procedures, including veneers, whitening, and smile makeovers.',
    },
    {
      title: 'Orthodontics',
      description: 'Discreet alignment solutions including Invisalign and modern braces tailored to your lifestyle.',
    },
    {
      title: 'Dental Implants',
      description: 'Permanent, natural-looking tooth replacements using the latest implant technology.',
    },
    {
      title: 'Preventive Care',
      description: 'Comprehensive examinations, cleanings, and personalized care plans to maintain optimal oral health.',
    },
    {
      title: 'Oral Surgery',
      description: 'Expert surgical procedures performed with precision and the highest standards of comfort.',
    },
    {
      title: 'Pediatric Dentistry',
      description: 'Gentle, specialized care designed to give children a lifetime of healthy smiles.',
    },
  ];

  const testimonials = [
    {
      name: 'Sophia Anderson',
      role: 'Patient since 2018',
      quote: 'TA Dentist redefined my expectations of dental care. The attention to detail and personal care is unparalleled.',
    },
    {
      name: 'Jonathan Reeves',
      role: 'Patient since 2020',
      quote: 'Exceptional service from start to finish. The team treats every patient with genuine care and professionalism.',
    },
    {
      name: 'Isabella Martinez',
      role: 'Patient since 2017',
      quote: 'A truly elite dental experience. Modern technology paired with old-fashioned hospitality.',
    },
  ];

  return (
    <>
      <Head>
        <title>TA Dentist — Elite Dental Care</title>
        <meta name="description" content="Premium dental care with a personal touch. TA Dentist offers cosmetic, restorative, and preventive services." />
      </Head>

      <div className="page">
        {/* Navigation */}
        <nav className="nav">
          <div className="nav-inner">
            <div className="logo">
              <span className="logo-mark">TA</span>
              <span className="logo-text">DENTIST</span>
            </div>
            <ul className="nav-links">
              <li><a onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}>Home</a></li>
              <li><a onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'active' : ''}>About</a></li>
              <li><a onClick={() => setActiveTab('services')} className={activeTab === 'services' ? 'active' : ''}>Services</a></li>
              <li><a onClick={() => setActiveTab('contact')} className={activeTab === 'contact' ? 'active' : ''}>Contact</a></li>
            </ul>
            <button className="cta-btn" onClick={() => setActiveTab('contact')}>Book Consultation</button>
          </div>
        </nav>

        {/* HOME */}
        {activeTab === 'home' && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">Established Excellence in Dental Care</span>
                <h1>Crafting Confident Smiles<br />with Uncompromising Care</h1>
                <p className="hero-sub">
                  At TA Dentist, we blend artistry, advanced technology, and personalized attention to deliver an elite dental experience.
                </p>
                <div className="hero-actions">
                  <button className="cta-btn" onClick={() => setActiveTab('contact')}>Schedule a Visit</button>
                  <button className="ghost-btn" onClick={() => setActiveTab('services')}>Explore Services</button>
                </div>
              </div>
              <div className="hero-stats">
                <div><strong>20+</strong><span>Years of Excellence</span></div>
                <div><strong>10,000+</strong><span>Smiles Transformed</span></div>
                <div><strong>5.0</strong><span>Patient Rating</span></div>
              </div>
            </section>

            <section className="features">
              <div className="section-header">
                <span className="eyebrow">Our Promise</span>
                <h2>The Highest Standard of Dental Artistry</h2>
              </div>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-num">01</div>
                  <h3>Precision Diagnostics</h3>
                  <p>State-of-the-art imaging and meticulous evaluation to inform every treatment plan.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-num">02</div>
                  <h3>Bespoke Treatment</h3>
                  <p>Personalized care plans tailored to your goals, preferences, and lifestyle.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-num">03</div>
                  <h3>Refined Comfort</h3>
                  <p>A serene clinical environment designed for relaxation and reassurance.</p>
                </div>
              </div>
            </section>

            <section className="testimonials">
              <div className="section-header">
                <span className="eyebrow">Client Voices</span>
                <h2>Trusted by Discerning Patients</h2>
              </div>
              <div className="testimonial-grid">
                {testimonials.map((t, i) => (
                  <div key={i} className="testimonial-card">
                    <p className="quote">"{t.quote}"</p>
                    <div className="t-author">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ABOUT */}
        {activeTab === 'about' && (
          <section className="about">
            <div className="about-hero">
              <span className="eyebrow">About TA Dentist</span>
              <h1>Where Science Meets Artistry</h1>
            </div>
            <div className="about-content">
              <div className="about-text">
                <p className="lead">
                  Founded on the principle that exceptional dental care should be both a clinical achievement and a profoundly personal experience, TA Dentist has earned its reputation as a destination for those who seek the very finest.
                </p>
                <p>
                  Our practice unites world-class clinicians, master technicians, and a refined hospitality ethos to provide an experience that transcends conventional dentistry. From the moment you arrive, every detail has been considered to ensure your comfort, your privacy, and your peace of mind.
                </p>
                <p>
                  Led by Dr. Thomas Aldridge, our team continually invests in advanced training and technology, ensuring our patients benefit from the latest innovations in cosmetic, restorative, and preventive dentistry.
                </p>
              </div>
              <div className="about-values">
                <div className="value-item">
                  <h4>Integrity</h4>
                  <p>Honest counsel and ethical care, always.</p>
                </div>
                <div className="value-item">
                  <h4>Excellence</h4>
                  <p>An uncompromising standard in every detail.</p>
                </div>
                <div className="value-item">
                  <h4>Discretion</h4>
                  <p>Your privacy is treated with the utmost care.</p>
                </div>
                <div className="value-item">
                  <h4>Innovation</h4>
                  <p>Pioneering techniques for superior outcomes.</p>
                </div>
              </div>
            </div>

            <div className="team">
              <div className="section-header">
                <span className="eyebrow">Our Team</span>
                <h2>Distinguished Practitioners</h2>
              </div>
              <div className="team-grid">
                <div className="team-card">
                  <div className="team-photo">TA</div>
                  <h3>Dr. Thomas Aldridge</h3>
                  <span>Founder & Lead Dentist</span>
                  <p>DDS, Harvard School of Dental Medicine. Two decades of clinical excellence in cosmetic and restorative dentistry.</p>
                </div>
                <div className="team-card">
                  <div className="team-photo">EH</div>
                  <h3>Dr. Eleanor Hayes</h3>
                  <span>Orthodontic Specialist</span>
                  <p>Board-certified orthodontist specializing in adult and discreet alignment solutions.</p>
                </div>
                <div className="team-card">
                  <div className="team-photo">MR</div>
                  <h3>Dr. Marcus Reid</h3>
                  <span>Implantologist</span>
                  <p>Internationally recognized for advanced implant techniques and full-arch restoration.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SERVICES */}
        {activeTab === 'services' && (
          <section className="services">
            <div className="section-header centered">
              <span className="eyebrow">Our Services</span>
              <h1>A Complete Spectrum of Care</h1>
              <p className="lead">From routine wellness to advanced reconstructive care, TA Dentist offers a comprehensive suite of services delivered with mastery.</p>
            </div>
            <div className="services-grid">
              {services.map((s, i) => (
                <div key={i} className="service-card">
                  <div className="service-num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <a className="learn-more" onClick={() => setActiveTab('contact')}>Inquire <span>&rarr;</span></a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT */}
        {activeTab === 'contact' && (
          <section className="contact">
            <div className="contact-grid">
              <div className="contact-info">
                <span className="eyebrow">Get in Touch</span>
                <h1>Schedule Your Private Consultation</h1>
                <p className="lead">We invite you to experience the TA Dentist difference. Reach out to arrange a personalized consultation.</p>

                <div className="info-block">
                  <h4>Visit Us</h4>
                  <p>1240 Park Avenue, Suite 800<br />New York, NY 10128</p>
                </div>
                <div className="info-block">
                  <h4>Direct Line</h4>
                  <p>+1 (212) 555-0188</p>
                </div>
                <div className="info-block">
                  <h4>Correspondence</h4>
                  <p>concierge@tadentist.com</p>
                </div>
                <div className="info-block">
                  <h4>Hours</h4>
                  <p>Monday — Friday: 8:00 AM — 7:00 PM<br />Saturday: 9:00 AM — 4:00 PM</p>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Send a Message</h3>
                <div className="field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Message</label>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="cta-btn full">
                  {submitted ? 'Message Received — Thank You' : 'Submit Inquiry'}
                </button>
              </form>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-mark">TA</span>
                <span className="logo-text">DENTIST</span>
              </div>
              <p>Elite dental care, refined.</p>
            </div>
            <div className="footer-col">
              <h5>Practice</h5>
              <a onClick={() => setActiveTab('about')}>About</a>
              <a onClick={() => setActiveTab('services')}>Services</a>
              <a onClick={() => setActiveTab('contact')}>Contact</a>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <span>1240 Park Avenue</span>
              <span>New York, NY 10128</span>
              <span>+1 (212) 555-0188</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} TA Dentist. All rights reserved.</span>
            <span>Privacy · Terms · Accessibility</span>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #1a1d23; background: #fafaf7; -webkit-font-smoothing: antialiased; }
        a { cursor: pointer; text-decoration: none; color: inherit; }
        button { cursor: pointer; font-family: inherit; }
      `}</style>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: linear-gradient(180deg, #fafaf7 0%, #f4f1eb 100%);
        }

        /* NAV */
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(250, 250, 247, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }
        .nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 22px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo { display: flex; align-items: center; gap: 12px; cursor: pointer; }
        .logo-mark {
          width: 42px; height: 42px;
          background: #1a1d23; color: #d4b886;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 14px; letter-spacing: 1px;
          font-family: 'Playfair Display', Georgia, serif;
        }
        .logo-text {
          font-size: 14px; letter-spacing: 4px; font-weight: 600; color: #1a1d23;
        }
        .nav-links {
          display: flex; gap: 40px; list-style: none;
        }
        .nav-links a {
          font-size: 13px;
          letter-spacing: 1.5px;
          font-weight: 500;
          text-transform: uppercase;
          color: #5a5e66;
          transition: color 0.2s;
          padding: 6px 0;
          border-bottom: 1px solid transparent;
        }
        .nav-links a:hover, .nav-links a.active {
          color: #1a1d23;
          border-bottom-color: #d4b886;
        }
        .cta-btn {
          background: #1a1d23;
          color: #fff;
          border: none;
          padding: 14px 28px;
          font-size: 12px;
          letter-spacing: 1.8px;
          font-weight: 600;
          text-transform: uppercase;
          transition: all 0.3s;
        }
        .cta-btn:hover {
          background: #d4b886;
          color: #1a1d23;
        }
        .cta-btn.full { width: 100%; padding: 18px; }
        .ghost-btn {
          background: transparent;
          color: #1a1d23;
          border: 1px solid #1a1d23;
          padding: 14px 28px;
          font-size: 12px;
          letter-spacing: 1.8px;
          font-weight: 600;
          text-transform: uppercase;
          transition: all 0.3s;
        }
        .ghost-btn:hover { background: #1a1d23; color: #fff; }

        .eyebrow {
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #d4b886;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 18px;
        }

        h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; color: #1a1d23; }

        /* HERO */
        .hero {
          max-width: 1280px;
          margin: 0 auto;
          padding: 100px 40px 80px;
        }
        .hero-content { max-width: 780px; }
        .hero h1 {
          font-size: 64px;
          line-height: 1.1;
          font-weight: 500;
          margin-bottom: 28px;
          letter-spacing: -1px;
        }
        .hero-sub {
          font-size: 18px;
          line-height: 1.7;
          color: #5a5e66;
          max-width: 580px;
          margin-bottom: 44px;
        }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-stats {
          margin-top: 100px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          padding-top: 50px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }
        .hero-stats > div { display: flex; flex-direction: column; gap: 8px; }
        .hero-stats strong {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 42px;
          font-weight: 500;
          color: #1a1d23;
        }
        .hero-stats span {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #5a5e66;
        }

        /* FEATURES */
        .features {
          max-width: 1280px;
          margin: 0 auto;
          padding: 100px 40px;
        }
        .section-header { margin-bottom: 60px; }
        .section-header.centered { text-align: center; }
        .section-header h1, .section-header h2 {
          font-size: 48px;
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: -0.5px;
        }
        .section-header h1 { font-size: 56px; }
        .section-header .lead { margin-top: 20px; font-size: 17px; color: #5a5e66; line-height: 1.7; max-width: 680px; }
        .section-header.centered .lead { margin-left: auto; margin-right: auto; }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .feature-card {
          background: #fff;
          padding: 50px 36px;
          border: 1px solid rgba(0,0,0,0.06);
          transition: all 0.4s;
        }
        .feature-card:hover {
          border-color: #d4b886;
          transform: translateY(-4px);
        }
        .feature-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 28px;
          color: #d4b886;
          margin-bottom: 24px;
        }
        .feature-card h3 {
          font-size: 24px;
          margin-bottom: 14px;
          font-weight: 500;
        }
        .feature-card p { color: #5a5e66; line-height: 1.7; font-size: 15px; }

        /* TESTIMONIALS */
        .testimonials {
          max-width: 1280px;
          margin: 0 auto;
          padding: 80px 40px 120px;
        }
        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .testimonial-card {
          background: #1a1d23;
          color: #f4f1eb;
          padding: 44px 36px;
          position: relative;
        }
        .testimonial-card .quote {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 20px;
          line-height: 1.6;
          font-style: italic;
          margin-bottom: 30px;
          color: #f4f1eb;
        }
        .t-author { display: flex; flex-direction: column; gap: 4px; }
        .t-author strong { color: #d4b886; font-size: 15px; }
        .t-author span { font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #9a9da4; }

        /* ABOUT */
        .about { max-width: 1280px; margin: 0 auto; padding: 100px 40px; }
        .about-hero { margin-bottom: 80px; }
        .about-hero h1 { font-size: 64px; font-weight: 500; letter-spacing: -1px; }
        .about-content {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 80px;
          margin-bottom: 120px;
        }
        .lead { font-size: 19px; line-height: 1.7; color: #1a1d23; margin-bottom: 24px; }
        .about-text p { color: #5a5e66; line-height: 1.8; font-size: 16px; margin-bottom: 20px; }
        .about-values {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-self: start;
        }
        .value-item {
          padding: 24px 0;
          border-top: 1px solid rgba(0,0,0,0.1);
        }
        .value-item h4 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 22px;
          color: #1a1d23;
          margin-bottom: 8px;
          font-weight: 500;
        }
        .value-item p { font-size: 14px; color: #5a5e66; line-height: 1.6; }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .team-card {
          background: #fff;
          padding: 40px 32px;
          text-align: center;
          border: 1px solid rgba(0,0,0,0.06);
          transition: all 0.3s;
        }
        .team-card:hover { border-color: #d4b886; }
        .team-photo {
          width: 100px; height: 100px;
          margin: 0 auto 24px;
          background: linear-gradient(135deg, #1a1d23, #2c3038);
          color: #d4b886;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 28px;
          font-weight: 500;
          letter-spacing: 2px;
          border-radius: 50%;
        }
        .team-card h3 { font-size: 22px; font-weight: 500; margin-bottom: 6px; }
        .team-card span { font-size: 12px; color: #d4b886; letter-spacing: 2px; text-transform: uppercase; font-weight: 600; }
        .team-card p { margin-top: 18px; color: #5a5e66; line-height: 1.6; font-size: 14px; }

        /* SERVICES */
        .services { max-width: 1280px; margin: 0 auto; padding: 100px 40px; }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-top: 60px;
        }
        .service-card {
          background: #fff;
          padding: 44px 36px;
          border: 1px solid rgba(0,0,0,0.06);
          transition: all 0.4s;
          display: flex;
          flex-direction: column;
        }
        .service-card:hover {
          border-color: #d4b886;
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.06);
        }
        .service-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 32px;
          color: #d4b886;
          margin-bottom: 28px;
        }
        .service-card h3 { font-size: 24px; margin-bottom: 14px; font-weight: 500; }
        .service-card p { color: #5a5e66; line-height: 1.7; flex: 1; margin-bottom: 24px; }
        .learn-more {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 600;
          color: #1a1d23;
          display: inline-flex; align-items: center; gap: 8px;
          transition: gap 0.3s, color 0.3s;
        }
        .learn-more:hover { color: #d4b886; gap: 14px; }

        /* CONTACT */
        .contact { max-width: 1280px; margin: 0 auto; padding: 100px 40px; }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        .contact-info h1 {
          font-size: 52px;
          font-weight: 500;
          line-height: 1.15;
          margin-bottom: 24px;
          letter-spacing: -0.5px;
        }
        .info-block {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid rgba(0,0,0,0.1);
        }
        .info-block h4 {
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #d4b886;
          margin-bottom: 10px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
        }
        .info-block p { color: #1a1d23; line-height: 1.7; font-size: 15px; }

        .contact-form {
          background: #fff;
          padding: 50px 44px;
          border: 1px solid rgba(0,0,0,0.06);
        }
        .contact-form h3 {
          font-size: 28px;
          font-weight: 500;
          margin-bottom: 32px;
        }
        .field { margin-bottom: 22px; }
        .field label {
          display: block;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #5a5e66;
          margin-bottom: 8px;
          font-weight: 600;
        }
        .field input, .field textarea {
          width: 100%;
          padding: 14px 0;
          border: none;
          border-bottom: 1px solid rgba(0,0,0,0.15);
          background: transparent;
          font-family: inherit;
          font-size: 15px;
          color: #1a1d23;
          outline: none;
          transition: border-color 0.3s;
        }
        .field input:focus, .field textarea:focus { border-bottom-color: #d4b886; }
        .field textarea { resize: vertical; }

        /* FOOTER */
        .footer {
          background: #1a1d23;
          color: #9a9da4;
          margin-top: 60px;
          padding: 80px 40px 30px;
        }
        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
          padding-bottom: 50px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .footer-brand .logo .logo-text { color: #f4f1eb; }
        .footer-brand p { margin-top: 16px; color: #9a9da4; font-size: 14px; max-width: 320px; line-height: 1.7; }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-col h5 {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #d4b886;
          margin-bottom: 8px;
          font-weight: 600;
        }
        .footer-col a, .footer-col span { font-size: 14px; color: #9a9da4; transition: color 0.2s; }
        .footer-col a:hover { color: #d4b886; }
        .footer-bottom {
          max-width: 1280px;
          margin: 30px auto 0;
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          letter-spacing: 1px;
          color: #5a5e66;
        }

        @media (max-width: 968px) {
          .nav-links { display: none; }
          .nav-inner { padding: 18px 24px; }
          .hero { padding: 60px 24px 50px; }
          .hero h1 { font-size: 40px; }
          .hero-stats { grid-template-columns: 1fr; gap: 20px; margin-top: 60px; }
          .features, .testimonials, .about, .services, .contact { padding: 60px 24px; }
          .features-grid, .testimonial-grid, .team-grid, .services-grid { grid-template-columns: 1fr; }
          .about-content { grid-template-columns: 1fr; gap: 50px; }
          .about-values { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; gap: 50px; }
          .section-header h1, .section-header h2 { font-size: 36px; }
          .about-hero h1, .contact-info h1 { font-size: 38px; }
          .footer-inner { grid-template-columns: 1fr; gap: 40px; }
          .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
        }
      `}</style>
    </>
  );
}