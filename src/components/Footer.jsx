import miniLogo from '../assets/mini_logo.png'
import './Footer.css'

const navLinks = [
  { label: 'Про нас', href: '#about' },
  { label: 'Послуги', href: '#services' },
  { label: 'Контакти', href: '#contacts' },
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
          <a href="#top" className="footer__logo">
            <span>Abstracty</span>
            <img src={miniLogo} alt="" className="footer__logo-img" />
          </a>
          <p className="footer__text">
            Студія веб-розробки Abstracty - оцифруйте ваш бізнес
          </p>
        </div>

        {/* ---------- Колонка 2: навігація по сайту ---------- */}
        <nav className="footer__col footer__list" aria-label="Навігація по сайту">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="footer__link">
              {link.label}
            </a>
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
    </footer>
  )
}