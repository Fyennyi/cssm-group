import { useRouter } from 'next/router'
import Head from 'next/head'
import Layout from '../components/Layout'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PortfolioGrid from '../components/PortfolioGrid'
import Projects from '../components/Projects'
import { useLanguage } from '../contexts/LanguageContext'

export default function Home() {
  const { t } = useLanguage();

  const { basePath } = useRouter();

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = event.target.name.value;
    const email = event.target.email.value;
    const message = event.target.message.value;

    const mailtoLink = `mailto:questions@cssm.pp.ua?subject=New Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}`;

    window.location.href = mailtoLink;
  };

  return (
    <Layout>
      <Head>
        <title>{t('site-title')}</title>
      </Head>
      <Header />

      <main>
        <section className="hero">
          <div className="wrap">
            <h1>{t('section1-subtitle')}</h1>
            <a href="#portfolio" className="btn">{t('section5-title')}</a>
            <div className="mosaic">
              <img src={`${basePath}/img/newland_games_komunikatsiya_sotsialni_merezhi.webp`} alt="NewLand Games" />
              <img src={`${basePath}/img/newland_games_logotipy_varianty.webp`} alt="NewLand Games" />
            </div>
          </div>
        </section>

        <section id="about" className="band">
          <div className="wrap side">
            <h2>{t('section2-title')}</h2>
            <p>{t('section2-content')}</p>
          </div>
        </section>

        <section id="services" className="band deep">
          <div className="wrap side">
            <h2>{t('section4-title')}</h2>
            <div>
              <ul className="services">
                {['item1', 'item2', 'item3', 'item4', 'item5'].map((item) => (
                  <li key={item}>{t(`section4-${item}`)}</li>
                ))}
              </ul>
              <a href="#contact" className="btn">{t('section4-button')}</a>
            </div>
          </div>
        </section>

        <PortfolioGrid />

        <Projects />

        <section id="contact" className="band">
          <div className="wrap side">
            <div>
              <h2>{t('section6-title')}</h2>
              <p>{t('section6-content')}</p>
            </div>
            <form className="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('form-name-label')}</label>
                <input className="form-control" type="text" id="name" name="name" required autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">{t('form-email-label')}</label>
                <input className="form-control" type="email" id="email" name="email" required autoComplete="email" />
              </div>
              <div className="form-group">
                <label htmlFor="message">{t('form-message-label')}</label>
                <textarea className="form-control" id="message" name="message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn">{t('form-submit-button')}</button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </Layout>
  )
}
