import Header from './components/Header'
import Hero from './components/Hero'

export default function App() {
  return (
    <>
      <Header />
      <Hero />

      {/* Біла частина під hero. Сюди додаватимете наступні секції */}
      <section id="about" style={{ minHeight: '100vh', padding: '80px 40px' }}>
        <h2>Про нас</h2>
      </section>
    </>
  )
}