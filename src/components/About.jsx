import { useEffect, useRef, useState } from 'react'
import './About.css'

const items = [
  {
    title: 'Наш підхід',
    text: 'Думайте про нас як про магічну паличку, яка втілює в життя все, чого ви забажаєте. Ми очікуємо від вас лише детально продуману бізнес-ідею, а її ми на високому рівні перетворимо на цифровий продукт, позбавивши вас усіх технічних турбот.',
  },
  {
    title: 'Індиві\u00ADдуальність',
    text: 'Підбираємо рішення індивідуально, відповідно до потреб кожного проєкту, а також заздалегідь впроваджуємо заходи, які дадуть змогу легко розширити його в майбутньому, якщо виникне така потреба.',
  },
  {
    title: 'Комунікація',
    text: "Підтримуємо постійний зв'язок із клієнтом протягом усієї роботи над проєктом, щоб досягти якнайкращого результату.",
  },
]

/* ---------- Іконки для лічильників (inline SVG) ---------- */
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  )
}

function SparklesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.9 15.5A2 2 0 0 0 8.5 14.1l-6.1-1.6a.5.5 0 0 1 0-1l6.1-1.6A2 2 0 0 0 9.9 8.5l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z" />
      <path d="M20 3v4M22 5h-4" />
    </svg>
  )
}

/* ---------- Лічильники ---------- */
const stats = [
  { id: 'years', from: 0, to: 2, suffix: '+', label: 'роки досвіду', Icon: ClockIcon },
  { id: 'projects', from: 0, to: 50, suffix: '+', label: 'успішних проєктів', Icon: LayersIcon },
  { id: 'issues', from: 999, to: 0, suffix: '', label: 'технічних складностей для вас', Icon: SparklesIcon },
]

const COUNT_DURATION = 2200 // мс, однакова для всіх лічильників
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

function Stats() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0) // 0 → 1, один на всі лічильники

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let started = false
    let observer

    const run = () => {
      if (started) return
      started = true

      if (reduceMotion) {
        setProgress(1)
        return
      }

      const t0 = performance.now()
      const tick = (now) => {
        const t = Math.min(Math.max((now - t0) / COUNT_DURATION, 0), 1)
        setProgress(t)
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    // Запускаємо, коли блок з'являється на екрані
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            run()
            observer.disconnect()
          }
        },
        { threshold: 0.35 },
      )
      observer.observe(el)
    } else {
      run()
    }

    return () => {
      observer?.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  const eased = easeOutCubic(progress)

  return (
    <ul className="stats" ref={ref}>
      {stats.map(({ id, from, to, suffix, label, Icon }) => {
        const value = Math.round(from + (to - from) * eased)

        return (
          <li key={id} className={`stats__item stats__item--${id}`}>
            <span className="stats__icon">
              <Icon />
            </span>
            <div className="stats__body">
              <span className="stats__value" aria-hidden="true">
                {value}
                {suffix}
              </span>
              {/* Для скрінрідерів — одразу кінцеве значення */}
              <span className="stats__sr">
                {to}
                {suffix}
              </span>
              <span className="stats__label">{label}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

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

        {/* ---------- Лічильники ---------- */}
        {/* На комп'ютері — внизу на всю ширину, на смартфонах — між текстом і вкладками */}
        <Stats />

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