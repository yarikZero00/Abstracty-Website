import { useRef, useState } from 'react'
import './About.css'

const items = [
  {
    title: 'Наш підхід',
    text: 'Думайте про нас як про магічну паличку, яка втілює в життя все, чого ви забажаєте. Ми очікуємо від вас лише детально продуману бізнес-ідею, а її ми на високому рівні перетворимо на цифровий продукт, позбавивши вас усіх технічних турбот.',
  },
  {
    title: 'Індивідуальність',
    text: 'Підбираємо рішення індивідуально, відповідно до потреб кожного проєкту, а також заздалегідь впроваджуємо заходи, які дадуть змогу легко розширити його в майбутньому, якщо виникне така потреба.',
  },
  {
    title: 'Комунікація',
    text: "Підтримуємо постійний зв'язок із клієнтом протягом усієї роботи над проєктом, щоб досягти якнайкращого результату.",
  },
]

export default function About() {
  // active — відкрита вкладка, prev — попередня (лишається під новою, поки та виїжджає)
  const [view, setView] = useState({ active: 0, prev: null })
  const timer = useRef(null)

  const select = (i) =>
    setView((v) => (v.active === i ? v : { active: i, prev: v.active }))

  // Невелика затримка, щоб вкладки не смикалися, коли курсор просто проїжджає повз
  const openWithDelay = (i) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => select(i), 90)
  }

  const cancelDelay = () => clearTimeout(timer.current)

  const openNow = (i) => {
    clearTimeout(timer.current)
    select(i)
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

        {/* ---------- Права частина: вкладки у стилі Chrome ---------- */}
        <div className="tabs">
          <div className="tabs__bar" role="tablist">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`tab-${i}`}
                aria-selected={i === view.active}
                aria-controls={`panel-${i}`}
                className={`tabs__tab tabs__tab--${i + 1} ${
                  i === view.active ? 'is-active' : ''
                }`}
                onMouseEnter={() => openWithDelay(i)}
                onMouseLeave={cancelDelay}
                onClick={() => openNow(i)}
                onFocus={() => openNow(i)}
              >
                <span className="tabs__num">0{i + 1}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          <div className="tabs__stage">
            {items.map((item, i) => {
              const state =
                i === view.active ? 'is-active' : i === view.prev ? 'is-prev' : ''

              return (
                <div
                  key={item.title}
                  id={`panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${i}`}
                  aria-hidden={i !== view.active}
                  className={`tabs__panel tabs__panel--${i + 1} ${state}`}
                >
                  <p className="tabs__text">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}