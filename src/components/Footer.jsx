import { Link } from 'react-router-dom'
import miniLogo from '../assets/mini_logo.webp'
import './Footer.css'

// Шляхи починаються з "/#", щоб навігація працювала і зі сторінки /privacy
const navLinks = [
  { label: 'Про нас', to: '/#about' },
  { label: 'Послуги', to: '/#services' },
  { label: 'Контакти', to: '/#contacts' },
]

// label — назва зліва, text — те, що показується як посилання справа
const contactLinks = [
  {
    label: 'Telegram',
    text: '@AbstractyDev',
    href: 'https://t.me/AbstractyDev',
    external: true,
  },
  {
    label: 'Email',
    text: 'zerowkacp@gmail.com',
    href: 'mailto:zerowkacp@gmail.com',
  },
  {
    label: 'Phone',
    text: '+380 67 851 5557',
    href: 'tel:+380678515557',
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      {/* Анімований фон: розмиті плями, що повільно переливаються */}
      <div className="footer__bg" aria-hidden="true">
        <span className="footer__blob footer__blob--1" />
        <span className="footer__blob footer__blob--2" />
        <span className="footer__blob footer__blob--3" />
        <span className="footer__blob footer__blob--4" />
        <span className="footer__blob footer__blob--5" />
      </div>

      <div className="footer__inner">
        {/* ---------- Колонка 1: логотип і опис ---------- */}
        <div className="footer__col footer__brand">
          <Link to="/#top" className="footer__logo">
            <span>Abstracty</span>
            <img src={miniLogo} alt="" className="footer__logo-img" />
          </Link>
          <p className="footer__text">
            Студія веб-розробки Abstracty - оцифруйте ваш бізнес
          </p>
        </div>

        {/* ---------- Колонка 2: навігація по сайту ---------- */}
        <nav className="footer__col footer__list" aria-label="Навігація по сайту">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="footer__link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ---------- Колонка 3: контакти (Назва | значення) ---------- */}
        <div className="footer__col footer__list">
          {contactLinks.map((item) => (
            <div key={item.label} className="footer__contact">
              <span className="footer__label">{item.label}</span>
              <span className="footer__sep" aria-hidden="true">
                |
              </span>
              <a
                href={item.href}
                className="footer__link"
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {item.text}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Нижня смуга: копірайт + політика конфіденційності ---------- */}
      <div className="footer__bottom">
        <p className="footer__copy">© 2026 Abstracty. All rights reserved.</p>
        <Link to="/privacy" className="footer__link">
          Політика конфіденційності
        </Link>
      </div>
    </footer>
  )
}