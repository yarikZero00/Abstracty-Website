import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Contacts.css'

// Адреса бекенду. Можна перевизначити змінною VITE_API_URL (без слеша в кінці).
const API_URL = (
  import.meta.env.VITE_API_URL || 'https://abstracty-backend-production.up.railway.app'
).replace(/\/$/, '')

/* ---------- Іконки (inline SVG, окремі файли не потрібні) ---------- */
function TelegramIcon() {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true">
      <defs>
        <linearGradient id="tgGrad" x1="120" y1="0" x2="120" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2AABEE" />
          <stop offset="1" stopColor="#229ED9" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="120" fill="url(#tgGrad)" />
      <path
        fill="#fff"
        d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export default function Contacts() {
  const [result, setResult] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [service, setService] = useState('') // обрана послуга

  // Слухаємо подію з компонента Services (кнопка "Консультація")
  useEffect(() => {
    const onSelect = (e) => setService(e.detail)
    window.addEventListener('select-service', onSelect)
    return () => window.removeEventListener('select-service', onSelect)
  }, [])

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.target

    setStatus('sending')
    setResult('Надсилаємо...')

    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      service: formData.get('service'),
      message: String(formData.get('message') || '').trim() || null,
    }

    try {
      const response = await fetch(`${API_URL}/form/contactus`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        console.error('Backend error:', response.status, await response.text())
        setStatus('error')
        setResult('Помилка. Спробуйте ще раз.')
        return
      }

      setStatus('success')
      setResult('Дякуємо! Заявку надіслано, ми скоро з вами зв’яжемось.')
      form.reset()
      setService('')
    } catch (err) {
      console.error('Network error:', err)
      setStatus('error')
      setResult('Помилка мережі. Спробуйте ще раз.')
    }
  }

  return (
    <section id="contacts" className="contacts">
      {/* Декор: сітка з сірих точок */}
      <div className="contacts__grid-bg" />

      <div className="contacts__inner">
        {/* ---------- Ліва частина: заголовок + форма ---------- */}
        <div className="contacts__left">
          <h2 className="contacts__heading">
            Шукаєте надійних розробників? Зв’яжіться з нами!
          </h2>

          <form className="form" onSubmit={onSubmit}>
            <div className="form__row">
              <label className="form__field">
                <span>Ім’я</span>
                <input type="text" name="name" placeholder="Ваше ім’я" required />
              </label>
              <label className="form__field">
                <span>Телефон</span>
                <input type="tel" name="phone" placeholder="+380 ..." required />
              </label>
            </div>

            <div className="form__row">
              <label className="form__field">
                <span>Email</span>
                <input type="email" name="email" placeholder="name@mail.com" required />
              </label>
              <label className="form__field">
                <span>Послуга</span>
                {/* value кожного option має збігатися зі Service enum на бекенді */}
                <select
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="" disabled>
                    Оберіть послугу
                  </option>
                  <option value="Telegram-бот">Telegram-бот</option>
                  <option value="Вебсайт">Вебсайт</option>
                  <option value="Backend-розробка">Backend-розробка</option>
                </select>
              </label>
            </div>

            <label className="form__field">
              <span>
                  Повідомлення <em className="form__optional">(необов’язково)</em>
                </span>
              <textarea name="message" rows="4" placeholder="Розкажіть про ваш проєкт" />
            </label>

            <p className="form__consent">
              Надсилаючи цю форму, ви погоджуєтесь з нашою{' '}
              <Link to="/privacy" target="_blank" rel="noopener noreferrer">
                політикою конфіденційності
              </Link>
              .
            </p>

            <button type="submit" className="form__button" disabled={status === 'sending'}>
              {status === 'sending' ? 'Надсилаємо...' : 'Надіслати'}
              <span className="form__arrow">→</span>
            </button>

            <p className={`form__result form__result--${status}`}>{result}</p>
          </form>
        </div>

        {/* ---------- Права частина: список контактів ---------- */}
        <div className="contacts__right">
          <ul className="links">
            <li className="links__item">
              <span className="links__label links__label--telegram">Telegram</span>
              <span className="links__icon links__icon--telegram">
                <TelegramIcon />
              </span>
              <a
                className="links__link"
                href="https://t.me/AbstractyDev"
                target="_blank"
                rel="noopener noreferrer"
              >
                @AbstractyDev
              </a>
            </li>

            <li className="links__item">
              <span className="links__label">Email</span>
              <span className="links__icon links__icon--mail">
                <MailIcon />
              </span>
              <a className="links__link" href="mailto:zerowkacp@gmail.com">
                zerowkacp@gmail.com
              </a>
            </li>

            <li className="links__item">
              <span className="links__label">Phone</span>
              <span className="links__icon links__icon--phone">
                <PhoneIcon />
              </span>
              <a className="links__link" href="tel:+380678515557">
                +380 67 851 5557
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}