import { useEffect, useState } from 'react'
import botsBackground from '../assets/bots_background.png'
import websitesBackground from '../assets/websites_background.jpg'
import developmentBackground from '../assets/development/background.png'
import background from '../assets/services_background.png'
import botChat from '../assets/bot_chat.png'
import websitesUrl from '../assets/websites_url.png'
import handCursor from '../assets/hand_cursor.png'
import websitesLaptop from '../assets/websites_laptop.png'
import telegramIcon from '../assets/telegram_icon.png'
import webIcon from '../assets/web_icon.png'
import developingIcon from '../assets/developing_icon.png'
import shape1 from '../assets/development/shape1.png'
import shape2 from '../assets/development/shape2.png'
import shape3 from '../assets/development/shape3.png'
import './Services.css'

const cards = [
  {
    title: 'Telegram-боти',
    service: 'Telegram-bot', // значення, яке підставиться в поле "Послуга" у формі
    icon: telegramIcon,
    text: 'Створюємо гнучких ботів різної складності та унікальним функціоналом. Для зручного адміністрування бота створюється адмін-панель прямо в середині нього',
  },
  {
    title: 'Вебсайти',
    service: 'Вебсайт',
    icon: webIcon,
    text: 'Розробляємо односторінкові та багатосторінкові складні сайти під потреби вашого бізнесу: від лендінгів до онлайн магазинів',
  },
  {
    title: 'Інтеграції та backend-розробка',
    service: 'Backend-розробка',
    icon: developingIcon,
    text: 'Інтегруємо різні інструменти та API, створюємо веб-застосунки та проектуємо backend-системи під них',
  },
]

// Фігура з 5 картинок. Порядок появи: 1, 2, 3, 2, 1.
// Параметри кожної картинки (n) налаштовуються в Services.css
// через змінні --dev{n}-... (наприклад --dev3-height, --dev3-rotate).
const devShapes = [
  { n: 1, src: shape1 },
  { n: 2, src: shape2 },
  { n: 3, src: shape3 },
  { n: 4, src: shape2 },
  { n: 5, src: shape1 },
]

// Передає обрану послугу в компонент Contacts і прокручує сторінку до форми
function goToContacts(service) {
  window.dispatchEvent(new CustomEvent('select-service', { detail: service }))
  document
    .getElementById('contacts')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Телефони, вузькі екрани та сенсорні пристрої: без анімацій наведення.
// Має збігатися з медіа-запитом "БЕЗ АНІМАЦІЙ" у Services.css
const MOBILE_QUERY = '(max-width: 900px), (hover: none)'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

export default function Services() {
  // Індекс картки, на яку наведено курсор (null — жодна)
  const [hovered, setHovered] = useState(null)
  const isMobile = useIsMobile()

  // При переході на мобільний режим скидаємо стан наведення
  useEffect(() => {
    if (isMobile) setHovered(null)
  }, [isMobile])

  return (
    <section
      id="services"
      className={`services ${hovered === 0 ? 'is-telegram' : ''} ${
        hovered === 1 ? 'is-websites' : ''
      } ${hovered === 2 ? 'is-development' : ''}`}
    >
      {/* Фони: основний + по одному на кожну картку, що плавно проявляються при наведенні */}
      <div
        className="services__bg"
        style={{ backgroundImage: `url(${background})` }}
      />
      {/* Додаткові фони та анімовані картинки — лише на комп'ютері */}
      {!isMobile && (
        <>
        <div
          className="services__bg services__bg--alt services__bg--telegram"
          style={{ backgroundImage: `url(${botsBackground})` }}
        />
        <div
          className="services__bg services__bg--alt services__bg--websites"
          style={{ backgroundImage: `url(${websitesBackground})` }}
        />
        <div
          className="services__bg services__bg--alt services__bg--development"
          style={{ backgroundImage: `url(${developmentBackground})` }}
        />

        {/* Telegram-боти: фрагмент чату */}
        <img src={botChat} alt="" className="services__tg" />

        {/* Вебсайти: посилання, курсор і ноутбук */}
        {/* <img src={websitesUrl} alt="" className="float float--url" /> */}
        {/* <img src={handCursor} alt="" className="float float--cursor" /> */}
        <img src={websitesLaptop} alt="" className="float float--laptop" />

        {/* Інтеграції та backend: 5 картинок, що по черзі виїжджають з лівого нижнього кута */}
        {devShapes.map(({ n, src }) => (
          <img
            key={n}
            src={src}
            alt=""
            className={`dev dev--${n}`}
          />
        ))}
        </>
      )}

      <div className="services__inner">
        <h2 className="services__heading">Послуги</h2>

        <div className="services__cards">
          {cards.map((card, i) => {
            const isActive = hovered === i
            const isDimmed = hovered !== null && hovered !== i

            return (
              <article
                key={card.title}
                tabIndex={isMobile ? undefined : 0}
                className={`card ${isActive ? 'is-active' : ''} ${
                  isDimmed ? 'is-dimmed' : ''
                }`}
                onMouseEnter={() => !isMobile && setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => !isMobile && setHovered(i)}
                onBlur={() => setHovered(null)}
              >
                <h3 className="card__title">{card.title}</h3>
                <img src={card.icon} alt="" className="card__icon" />
                <p className="card__text">{card.text}</p>
                <button
                  type="button"
                  className="card__button"
                  onClick={() => goToContacts(card.service)}
                >
                  Обговорити
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}