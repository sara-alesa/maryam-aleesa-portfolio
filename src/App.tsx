import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { content, type Lang } from './data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const stagger = {
  show: { transition: { staggerChildren: 0.08 } },
}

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
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#results', label: t.nav.results },
    { href: '#work', label: t.nav.work },
    { href: '#experience', label: t.nav.experience },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ]

  const switchLang = (next: Lang) => {
    setLang(next)
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a className="logo" href="#top">
            Maryam <span>Al-Eesa</span>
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
                onClick={() => switchLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'ar' ? 'active' : ''}
                onClick={() => switchLang('ar')}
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
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-shell">
            <div className="hero-content">
              <motion.div initial="hidden" animate="show" variants={stagger}>
                <motion.div className="hero-badge" variants={fadeUp}>
                  <i />
                  {t.hero.available}
                </motion.div>
                <motion.h1 variants={fadeUp}>{t.hero.brand}</motion.h1>
                <motion.p className="hero-role" variants={fadeUp}>
                  {t.hero.role}
                </motion.p>
                <motion.p className="hero-tagline" variants={fadeUp}>
                  {t.hero.tagline}
                </motion.p>
                <motion.div className="cta-row" variants={fadeUp}>
                  <a className="btn btn-primary" href="#work">
                    {t.hero.ctaPrimary}
                  </a>
                  <a className="btn btn-ghost" href="#contact">
                    {t.hero.ctaSecondary}
                  </a>
                </motion.div>
              </motion.div>
            </div>
            <motion.div
              className="hero-visual"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="hero-orb" />
              <div className="hero-float f1">
                <strong>19x</strong>
                <span>ROAS</span>
              </div>
              <div className="hero-float f2">
                <strong>462K+</strong>
                <span>{lang === 'ar' ? 'وصول' : 'Reach'}</span>
              </div>
              <div className="hero-float f3">
                <strong>−30%</strong>
                <span>CPL / CAC</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <motion.div
              className="about-panel"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-panel-caption">
                Marketing & Advertising · Portfolio
              </div>
            </motion.div>
            <motion.div
              className="about-copy"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              <motion.div className="eyebrow" variants={fadeUp}>
                {t.about.eyebrow}
              </motion.div>
              <motion.h2 className="section-title" variants={fadeUp}>
                {t.about.title}
              </motion.h2>
              <motion.p variants={fadeUp}>{t.about.p1}</motion.p>
              <motion.p variants={fadeUp}>{t.about.p2}</motion.p>
              <motion.p variants={fadeUp}>{t.about.p3}</motion.p>
            </motion.div>
          </div>
        </section>

        <section className="stats" id="results">
          <div className="container">
            <motion.div
              className="stats-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              {t.stats.map((stat) => (
                <motion.div className="stat" key={stat.label} variants={fadeUp}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <div className="eyebrow">{t.work.eyebrow}</div>
            <h2 className="section-title">{t.work.title}</h2>
            <p className="section-lead">{t.work.subtitle}</p>
            <motion.div
              className="work-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              {t.work.items.map((item) => (
                <motion.article className="work-card" key={item.client} variants={fadeUp}>
                  <h3>{item.client}</h3>
                  <p className="work-role">{item.role}</p>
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
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <div className="eyebrow">{t.experience.eyebrow}</div>
            <h2 className="section-title">{t.experience.title}</h2>
            <div className="timeline">
              {t.experience.items.map((job) => (
                <motion.article
                  className="exp-item"
                  key={`${job.role}-${job.period}`}
                  initial={{ opacity: 0, x: lang === 'ar' ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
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
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="eyebrow">{t.skills.eyebrow}</div>
            <h2 className="section-title">{t.skills.title}</h2>
            <motion.div
              className="skills-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              {t.skills.groups.map((group) => (
                <motion.div className="skill-group" key={group.title} variants={fadeUp}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <div className="eyebrow">{t.education.eyebrow}</div>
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
            <motion.div
              className="contact-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="eyebrow">{t.contact.eyebrow}</div>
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
              <div className="contact-ctas">
                <a className="btn btn-primary" href={`mailto:${t.contact.email}`}>
                  {t.hero.ctaSecondary}
                </a>
                <a
                  className="btn btn-ghost"
                  href={t.contact.planUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.contact.plan}
                </a>
              </div>
            </motion.div>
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
