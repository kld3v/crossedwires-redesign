import { useState, useEffect, useRef } from 'react'
import './App.css'

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <div className="nav__logo" onClick={() => scrollToSection('hero')}>
          <div className="nav__logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M12 8 L20 20 L12 32" stroke="var(--amber)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M28 8 L20 20 L28 32" stroke="var(--copper)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="nav__logo-text">Crossedwires</span>
        </div>

        <button className="nav__mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav__links ${mobileMenuOpen ? 'nav__links--open' : ''}`}>
          <button onClick={() => scrollToSection('about')}>About</button>
          <button onClick={() => scrollToSection('services')}>Services</button>
          <button onClick={() => scrollToSection('why-us')}>Why Us</button>
          <button onClick={() => scrollToSection('areas')}>Areas</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </div>

        <a href="tel:01452123456" className="nav__cta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span>Call Now</span>
        </a>
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__grid-overlay"></div>
      <div className="hero__circuit-lines">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`circuit-line circuit-line--${i + 1}`}></div>
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          <span>Serving Gloucester Since 1985</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-years">41 Years</span>
          <span className="hero__title-main">of Trusted Electrical Service</span>
        </h1>

        <p className="hero__subtitle">
          Your local, fully qualified electrician. Domestic & commercial work,
          rewiring, EV chargers, and 24/7 emergency call-outs.
        </p>

        <div className="hero__ctas">
          <a href="#contact" className="btn btn--primary">
            Get a Free Quote
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="tel:01452123456" className="btn btn--emergency">
            <span className="btn__pulse"></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Emergency Call-Out
          </a>
        </div>

        <div className="hero__trust-badges">
          <div className="trust-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>Fully Insured</span>
          </div>
          <div className="trust-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span>Part P Certified</span>
          </div>
          <div className="trust-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>24/7 Available</span>
          </div>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__visual-ring hero__visual-ring--1"></div>
        <div className="hero__visual-ring hero__visual-ring--2"></div>
        <div className="hero__visual-ring hero__visual-ring--3"></div>
        <div className="hero__visual-bolt">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M55 5 L25 50 L45 50 L40 95 L75 45 L52 45 L55 5"
                  fill="url(#boltGradient)" stroke="var(--amber)" strokeWidth="2"/>
            <defs>
              <linearGradient id="boltGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--amber)"/>
                <stop offset="100%" stopColor="var(--copper)"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}

// About Section
function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={`about ${isVisible ? 'about--visible' : ''}`} ref={sectionRef}>
      <div className="about__container">
        <div className="about__image">
          <div className="about__image-frame">
            <div className="about__image-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>James Fossett</span>
              <span className="about__image-subtitle">Owner & Master Electrician</span>
            </div>
          </div>
          <div className="about__years-badge">
            <span className="about__years-number">41</span>
            <span className="about__years-text">Years</span>
          </div>
        </div>

        <div className="about__content">
          <div className="section-label">
            <span className="section-label__line"></span>
            <span>About Crossedwires</span>
          </div>

          <h2 className="about__title">Gloucester's Most Experienced Electrician</h2>

          <p className="about__lead">
            Since 1985, I've been providing reliable electrical services to homes and
            businesses across Gloucester and the surrounding areas.
          </p>

          <p className="about__text">
            My name is James Fossett, and I founded Crossedwires over four decades ago
            with a simple principle: honest work at fair prices. That commitment hasn't
            changed. Whether you need a single socket installed or a complete rewire,
            you'll get the same attention to detail and quality workmanship.
          </p>

          <p className="about__text">
            I'm fully qualified, Part P certified, and carry comprehensive insurance.
            As a local tradesman, my reputation is everything – which is why I treat
            every job, big or small, as if it were in my own home.
          </p>

          <div className="about__stats">
            <div className="stat">
              <span className="stat__number">41+</span>
              <span className="stat__label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat__number">5000+</span>
              <span className="stat__label">Jobs Completed</span>
            </div>
            <div className="stat">
              <span className="stat__number">100%</span>
              <span className="stat__label">Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Services Section
function Services() {
  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
      title: 'Domestic Electrical',
      description: 'Complete home electrical services from repairs to full installations.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      ),
      title: 'Commercial Work',
      description: 'Electrical solutions for businesses, offices, and retail premises.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      title: 'Rewiring & Upgrades',
      description: 'Full and partial rewires for older properties. Bring your electrics up to standard.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M6 8h.01M6 12h.01M6 16h.01M10 8h8M10 12h8M10 16h8"/>
        </svg>
      ),
      title: 'Consumer Units',
      description: 'Fuse box upgrades and replacements to meet current regulations.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
          <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          <path d="M21 21v-2a4 4 0 0 0-3-3.87"/>
        </svg>
      ),
      title: 'Testing & Inspection',
      description: 'EICR reports, PAT testing, and electrical safety certificates.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: 'Emergency Call-Outs',
      description: '24/7 emergency response for urgent electrical problems.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      ),
      title: 'Lighting Installation',
      description: 'Indoor and outdoor lighting, including LED upgrades and smart lighting.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      ),
      title: 'EV Charger Installation',
      description: 'Home and workplace electric vehicle charging point installation.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
          <path d="M21.17 8A10 10 0 0 0 12 2v10h10a10 10 0 0 0-.83-4z"/>
        </svg>
      ),
      title: 'Smart Home Wiring',
      description: 'Future-proof your home with smart switches, thermostats, and automation.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <path d="M11 8v6M8 11h6"/>
        </svg>
      ),
      title: 'Fault Finding',
      description: 'Diagnostic testing to identify and repair electrical faults quickly.'
    }
  ]

  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className={`services ${isVisible ? 'services--visible' : ''}`} ref={sectionRef}>
      <div className="services__container">
        <div className="section-label section-label--center">
          <span className="section-label__line"></span>
          <span>Our Services</span>
          <span className="section-label__line"></span>
        </div>

        <h2 className="services__title">Complete Electrical Solutions</h2>
        <p className="services__subtitle">
          From simple repairs to complex installations, we've got you covered.
        </p>

        <div className="services__grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="services__cta">
          <p>Not sure what you need? Get in touch for free advice.</p>
          <a href="#contact" className="btn btn--primary">
            Request a Quote
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

// Why Choose Us Section
function WhyUs() {
  const reasons = [
    {
      number: '41+',
      title: 'Years of Experience',
      description: 'Four decades of solving electrical problems means there\'s nothing we haven\'t seen before.'
    },
    {
      number: '100%',
      title: 'Fully Qualified',
      description: 'Part P certified, City & Guilds qualified, and continuously trained on latest regulations.'
    },
    {
      number: '24/7',
      title: 'Emergency Response',
      description: 'Electrical emergencies don\'t wait. Neither do we. Call anytime, day or night.'
    },
    {
      number: '£5M',
      title: 'Public Liability',
      description: 'Fully insured for your complete peace of mind on every job we undertake.'
    }
  ]

  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" className={`why-us ${isVisible ? 'why-us--visible' : ''}`} ref={sectionRef}>
      <div className="why-us__container">
        <div className="section-label section-label--center section-label--light">
          <span className="section-label__line"></span>
          <span>Why Choose Us</span>
          <span className="section-label__line"></span>
        </div>

        <h2 className="why-us__title">The Crossedwires Difference</h2>

        <div className="why-us__grid">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="reason-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="reason-card__number">{reason.number}</span>
              <h3 className="reason-card__title">{reason.title}</h3>
              <p className="reason-card__description">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="why-us__guarantees">
          <div className="guarantee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>No Hidden Charges</span>
          </div>
          <div className="guarantee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>Written Quotes</span>
          </div>
          <div className="guarantee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>Clean & Tidy Work</span>
          </div>
          <div className="guarantee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>Guaranteed Workmanship</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      text: "James rewired our 1920s cottage. Absolutely brilliant work – neat, tidy, and he took real care with the period features. Wouldn't use anyone else.",
      author: "Margaret H.",
      location: "Churchdown"
    },
    {
      text: "Called at 10pm with a complete power failure. James was there within the hour and had us back up and running. True emergency service.",
      author: "David T.",
      location: "Gloucester City"
    },
    {
      text: "Had our EV charger installed. Great price, professional installation, and James explained everything clearly. Highly recommend Crossedwires.",
      author: "Sarah & Mark P.",
      location: "Cheltenham"
    },
    {
      text: "Used Crossedwires for our shop fit-out. On time, on budget, and the work passed inspection first time. Will definitely use again.",
      author: "Tom R.",
      location: "Quedgeley"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className={`testimonials ${isVisible ? 'testimonials--visible' : ''}`} ref={sectionRef}>
      <div className="testimonials__container">
        <div className="section-label section-label--center">
          <span className="section-label__line"></span>
          <span>Testimonials</span>
          <span className="section-label__line"></span>
        </div>

        <h2 className="testimonials__title">What Our Customers Say</h2>

        <div className="testimonials__carousel">
          <div className="testimonial-card">
            <svg className="testimonial-card__quote" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p className="testimonial-card__text">{testimonials[currentIndex].text}</p>
            <div className="testimonial-card__author">
              <span className="testimonial-card__name">{testimonials[currentIndex].author}</span>
              <span className="testimonial-card__location">{testimonials[currentIndex].location}</span>
            </div>
          </div>

          <div className="testimonials__dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonials__dot ${index === currentIndex ? 'testimonials__dot--active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Service Areas Section
function ServiceAreas() {
  const areas = [
    'Gloucester City',
    'Cheltenham',
    'Churchdown',
    'Quedgeley',
    'Brockworth',
    'Hucclecote',
    'Abbeydale',
    'Tuffley',
    'Barnwood',
    'Longlevens',
    'Innsworth',
    'Twigworth'
  ]

  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="areas" className={`areas ${isVisible ? 'areas--visible' : ''}`} ref={sectionRef}>
      <div className="areas__container">
        <div className="areas__content">
          <div className="section-label">
            <span className="section-label__line"></span>
            <span>Service Areas</span>
          </div>

          <h2 className="areas__title">Covering Gloucester & Beyond</h2>
          <p className="areas__text">
            Based in Gloucester, we provide electrical services throughout the city
            and surrounding areas. If you're not sure if we cover your location,
            just give us a call.
          </p>

          <div className="areas__list">
            {areas.map((area, index) => (
              <span key={index} className="areas__item" style={{ animationDelay: `${index * 0.05}s` }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {area}
              </span>
            ))}
          </div>
        </div>

        <div className="areas__map">
          <div className="areas__map-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Gloucester & Surrounding Areas</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your enquiry! James will be in touch shortly.')
  }

  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className={`contact ${isVisible ? 'contact--visible' : ''}`} ref={sectionRef}>
      <div className="contact__container">
        <div className="contact__info">
          <div className="section-label section-label--light">
            <span className="section-label__line"></span>
            <span>Get In Touch</span>
          </div>

          <h2 className="contact__title">Ready to Get Started?</h2>
          <p className="contact__text">
            Whether you need a quote, have a question, or need emergency assistance,
            we're here to help.
          </p>

          <div className="contact__methods">
            <a href="tel:01452123456" className="contact__method contact__method--phone">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div className="contact__method-content">
                <span className="contact__method-label">Call Us</span>
                <span className="contact__method-value">01452 123 456</span>
              </div>
            </a>

            <a href="mailto:james@crossedwires.co.uk" className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="contact__method-content">
                <span className="contact__method-label">Email</span>
                <span className="contact__method-value">james@crossedwires.co.uk</span>
              </div>
            </a>

            <div className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="contact__method-content">
                <span className="contact__method-label">Location</span>
                <span className="contact__method-value">Gloucester, England</span>
              </div>
            </div>
          </div>

          <div className="contact__emergency">
            <div className="contact__emergency-icon">
              <span className="pulse"></span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <div className="contact__emergency-content">
              <span className="contact__emergency-title">24/7 Emergency Line</span>
              <a href="tel:07700123456" className="contact__emergency-number">07700 123 456</a>
            </div>
          </div>
        </div>

        <div className="contact__form-wrapper">
          <form className="contact__form" onSubmit={handleSubmit}>
            <h3 className="contact__form-title">Request a Free Quote</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Service Required</label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                <option value="">Select a service...</option>
                <option value="domestic">Domestic Electrical</option>
                <option value="commercial">Commercial Work</option>
                <option value="rewiring">Rewiring & Upgrades</option>
                <option value="consumer-unit">Consumer Unit</option>
                <option value="testing">Testing & Inspection</option>
                <option value="ev-charger">EV Charger Installation</option>
                <option value="lighting">Lighting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Send Enquiry
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__logo">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M12 8 L20 20 L12 32" stroke="var(--amber)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M28 8 L20 20 L28 32" stroke="var(--copper)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Crossedwires</span>
            </div>
            <p className="footer__tagline">Your local electrician since 1985</p>
          </div>

          <div className="footer__links">
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#areas">Service Areas</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer__services">
            <h4>Services</h4>
            <span>Domestic Electrical</span>
            <span>Commercial Work</span>
            <span>Rewiring</span>
            <span>EV Chargers</span>
          </div>

          <div className="footer__contact">
            <h4>Contact</h4>
            <a href="tel:01452123456">01452 123 456</a>
            <a href="mailto:james@crossedwires.co.uk">james@crossedwires.co.uk</a>
            <span>Gloucester, England</span>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Crossedwires. All rights reserved.</p>
          <p>Part P Certified • Fully Insured • 41+ Years Experience</p>
        </div>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="app">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Testimonials />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
