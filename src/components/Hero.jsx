import Button from './Button'
import background from '../assets/background.webp'
import logo from '../assets/logo.webp'
import './Hero.css'

export default function Hero() {
  return (
    <section
      id="top"
      className="hero"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="hero__content">
        <div className="hero__left">
          <h1 className="hero__title">
            Автоматизація бізнесу за допомогою веб-сайтів та Telegram-ботів
          </h1>

          <p className="hero__subtitle">
            Студія веб-розробки Abstracty - оцифруйте ваш бізнес
          </p>

          <div className="hero__buttons">
            <Button variant="dark" size="lg" href="#contacts">
                Обговорити проєкт
            </Button>
            <Button variant="light" size="lg" href="#services">
                Наші послуги
            </Button>
            </div>
        </div>

        <div className="hero__right">
          <img src={logo} alt="Логотип Abstracty" className="hero__logo" />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Прокрутити вниз">
        <span />
      </a>
    </section>
  )
}