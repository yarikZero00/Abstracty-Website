import Button from './Button'
import miniLogo from '../assets/mini_logo.png' // ← новий імпорт
import './Header.css'

const links = [
  { label: 'Про нас', href: '#about' },
  { label: 'Послуги', href: '#services' },
  { label: 'Кейси', href: '#cases' },
  { label: 'Контакти', href: '#contacts' },
]

export default function Header() {
  return (
    <header className="header">
      <a href="#top" className="header__logo">
        <span>Abstracty</span>
        <img src={miniLogo} alt="" className="header__logo-img" />
      </a>

      <nav className="header__nav">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="header__link">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header__action">
        <Button variant="light" size="sm" href="#contacts">
          Консультація
        </Button>
      </div>
    </header>
  )
}