import { useRef, useState } from 'react'
import './About.css'

const items = [
  {
    title: 'Наш підхід',
    text: 'Думайте про нас як про магічну паличку яка робить все що ви захочете. Ми хочемо від вас як можна детальніше продуману бізнес ідею, після чого ми на високому рівні перетворимо її в цифрову, позбавивши вас від будь-яких технічних нюансів',
  },
  {
    title: 'Індивідуальність',
    text: 'Підбираємо рішення індивідуально відповідно до потреб проєкту, а також наперед впроваджуємо заходи які дадуть змогу легко розширити проєкт в майбутньому, якщо ви цього захочете',
  },
  {
    title: 'Комунікація',
    text: "Активно підтримуємо зв'язок із клієнтом протягом роботи над проєктом для досягнення якнайліпшого результату",
  },
]

export default function About() {
  const [active, setActive] = useState(0)
  const timer = useRef(null)

  // Невелика затримка, щоб вкладки не смикалися, коли курсор просто проїжджає повз
  const openWithDelay = (i) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setActive(i), 90)
  }

  const cancelDelay = () => clearTimeout(timer.current)

  const openNow = (i) => {
    clearTimeout(timer.current)
    setActive(i)
  }

  return (
    <section id="about" className="about">
      <div className="about__inner">
        {/* ---------- Ліва частина ---------- */}
        <div className="about__left">
          <span className="about__label">Про нас</span>

          <h2 className="about__title">
            <span className="about__brand">Abstracty</span> — команда
            розробників, яка створює сучасні вебсайти та Telegram-боти для
            бізнесу.
          </h2>

          <p className="about__text">
            Допомагаємо компаніям автоматизувати процеси, покращувати взаємодію
            з клієнтами та розвивати свою присутність в інтернеті
          </p>

          <span className="about__accent" />
        </div>

        {/* ---------- Права частина: accordion у вигляді вкладок ---------- */}
        <div className="tabs">
          {items.map((item, i) => {
            const isOpen = i === active

            return (
              <div
                key={item.title}
                className={`tabs__item ${isOpen ? 'is-open' : ''}`}
                onMouseEnter={() => openWithDelay(i)}
                onMouseLeave={cancelDelay}
              >
                <div className="tabs__row">
                  <button
                    type="button"
                    id={`tab-${i}`}
                    className="tabs__tab"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${i}`}
                    onClick={() => openNow(i)}
                    onFocus={() => openNow(i)}
                  >
                    <span className="tabs__num">0{i + 1}</span>
                    <span>{item.title}</span>
                  </button>
                </div>

                <div
                  id={`panel-${i}`}
                  role="region"
                  aria-labelledby={`tab-${i}`}
                  className="tabs__panel"
                >
                  <div className="tabs__inner">
                    <p className="tabs__text">{item.text}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}