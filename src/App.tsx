import { useEffect, useState } from 'react'
import { content, type Lang } from './data/content'

function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const t = content[lang]
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#results', label: t.nav.results },
    { href: '#experience', label: t.nav.experience },
    { href: '#work', label: t.nav.work },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a className="logo" href="#top">
            Mariam Aleesa
          </a>
          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'ar' ? 'active' : ''}
                onClick={() => setLang('ar')}
              >
                ع
              </button>
            </div>
            <button
              type="button"
              className="menu-btn"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
        <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <p className="hero-kicker">{t.hero.available}</p>
            <h1>{t.hero.brand}</h1>
            <p className="hero-role">{t.hero.role}</p>
            <p className="hero-tagline">{t.hero.tagline}</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#work">
                {t.hero.ctaPrimary}
              </a>
              <a className="btn btn-outline" href="#contact">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2 className="section-title">{t.about.title}</h2>
            </div>
            <div className="about-copy">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </div>
        </section>

        <section className="section section-tight" id="results">
          <div className="container">
            <div className="stats-grid">
              {t.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <p className="eyebrow">{t.experience.eyebrow}</p>
            <h2 className="section-title">{t.experience.title}</h2>
            <div className="timeline">
              {t.experience.items.map((job) => (
                <article className="exp-item" key={`${job.role}-${job.period}`}>
                  <div className="exp-meta">
                    <h3>{job.role}</h3>
                    <span className="exp-period">{job.period}</span>
                  </div>
                  <p className="exp-company">
                    {job.company} · {job.location}
                  </p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <p className="eyebrow">{t.work.eyebrow}</p>
            <h2 className="section-title">{t.work.title}</h2>
            <p className="section-lead">{t.work.subtitle}</p>
            <div className="work-list">
              {t.work.items.map((item) => (
                <article className="work-item" key={item.client}>
                  <div className="work-head">
                    <h3>{item.client}</h3>
                    <p className="work-role">{item.role}</p>
                  </div>
                  <p>{item.summary}</p>
                  <div className="tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {item.links.length > 0 && (
                    <div className="work-links">
                      {item.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <p className="eyebrow">{t.skills.eyebrow}</p>
            <h2 className="section-title">{t.skills.title}</h2>
            <div className="skills-grid">
              {t.skills.groups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <p className="eyebrow">{t.education.eyebrow}</p>
            <h2 className="section-title">{t.education.title}</h2>
            <div className="edu-grid">
              <div className="edu-card">
                {t.education.degrees.map((deg) => (
                  <div className="degree" key={deg.title}>
                    <h3>{deg.title}</h3>
                    <p className="place">{deg.place}</p>
                    <p className="period">{deg.period}</p>
                    <p>{deg.note}</p>
                  </div>
                ))}
              </div>
              <div>
                <div className="side-card">
                  <h3>{lang === 'ar' ? 'شهادات Coursera' : 'Coursera certifications'}</h3>
                  <ul className="certs">
                    {t.education.certs.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="side-card">
                  <h3>{lang === 'ar' ? 'اللغات' : 'Languages'}</h3>
                  <ul className="langs">
                    {t.education.languages.map((l) => (
                      <li key={l.name}>
                        <strong>{l.name}</strong>
                        {l.level}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container">
            <div className="contact-panel">
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.subtitle}</p>
              <div className="contact-links">
                <a href={`mailto:${t.contact.email}`}>
                  <small>Email</small>
                  <strong>{t.contact.email}</strong>
                </a>
                <a href={`tel:${t.contact.phone.replace(/\s/g, '')}`}>
                  <small>{lang === 'ar' ? 'الهاتف' : 'Phone'}</small>
                  <strong dir="ltr">{t.contact.phone}</strong>
                </a>
                <a href={t.contact.linkedinUrl} target="_blank" rel="noreferrer">
                  <small>LinkedIn</small>
                  <strong>{t.contact.linkedin}</strong>
                </a>
                <a href={t.contact.canvaUrl} target="_blank" rel="noreferrer">
                  <small>Canva</small>
                  <strong>{t.contact.canva}</strong>
                </a>
              </div>
              <div className="cta-row">
                <a className="btn btn-primary" href={`mailto:${t.contact.email}`}>
                  {t.hero.ctaSecondary}
                </a>
                <a
                  className="btn btn-outline"
                  href={t.contact.planUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.contact.plan}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">{t.footer}</div>
      </footer>
    </>
  )
}

export default App
