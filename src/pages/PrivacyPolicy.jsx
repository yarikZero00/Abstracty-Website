import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import './PrivacyPolicy.css'

const CONTACT_EMAIL = 'zerowkacp@gmail.com'
const LAST_UPDATED = '1 грудня 2026'

export default function PrivacyPolicy() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Політика конфіденційності — Abstracty'
    return () => {
      document.title = prevTitle
    }
  }, [])

  return (
    <div className="privacy-page">
      <div className="privacy__top">
        <Link to="/" className="privacy__back">
          ← На головну
        </Link>
      </div>

      <main className="privacy">
        <h1 className="privacy__title">Політика конфіденційності</h1>
        <p className="privacy__updated">Останнє оновлення: {LAST_UPDATED}</p>

        <section>
          <h2>1. Хто ми</h2>
          <p>
            Цей сайт належить студії веб-розробки Abstracty. Зв’язатися з нами щодо
            ваших даних можна за адресою{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </section>

        <section>
          <h2>2. Які дані ми збираємо</h2>
          <p>
            Лише ті, які ви самі вказуєте у формі зворотного зв’язку:
          </p>
          <ul>
            <li>ім’я;</li>
            <li>номер телефону;</li>
            <li>email;</li>
            <li>обрана послуга;</li>
            <li>повідомлення (необов’язково).</li>
          </ul>
          <p>
            Ми не використовуємо аналітику, рекламні пікселі та cookies для
            відстеження відвідувачів.
          </p>
        </section>

        <section>
          <h2>3. Навіщо ми використовуємо ці дані</h2>
          <p>
            Лише для того, щоб зв’язатися з вами щодо вашої заявки. Ми не продаємо
            ваші дані й не передаємо їх третім особам для маркетингу.
          </p>
        </section>

        <section>
          <h2>4. Як дані обробляються</h2>
          <p>
            Після відправки форми дані надходять на наш сервер, розміщений на
            платформі Railway, і одразу пересилаються через Telegram-бота в наш
            робочий чат у Telegram. У власній базі даних ми заявки не зберігаємо.
            Таким чином, ваші дані обробляють сервіси Railway та Telegram згідно з
            їхніми політиками конфіденційності.
          </p>
        </section>

        <section>
          <h2>5. Технічні дані</h2>
          <p>
            Під час відвідування сайту хостинг (Railway) може фіксувати технічні дані
            запитів, зокрема IP-адресу. Також сайт підвантажує шрифти з Google Fonts,
            тому ваш браузер звертається до серверів Google, які можуть отримати
            вашу IP-адресу.
          </p>
        </section>

        <section>
          <h2>6. Скільки часу зберігаються дані</h2>
          <p>
            Повідомлення із заявкою зберігається в нашому чаті Telegram, доки ми не
            видалимо його, але не довше, ніж це потрібно для обробки заявки та
            подальшої співпраці.
          </p>
        </section>

        <section>
          <h2>7. Ваші права</h2>
          <p>
            Ви можете попросити нас показати, виправити або видалити ваші дані,
            написавши на <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Ми
            відповімо протягом розумного строку.
          </p>
        </section>

        <section>
          <h2>8. Зміни політики</h2>
          <p>
            Ми можемо оновлювати цю політику. Актуальна версія завжди доступна на цій
            сторінці.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}