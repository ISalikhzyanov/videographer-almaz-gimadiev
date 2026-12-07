import { Link } from 'react-router-dom'
import homeImage from '../assets/home-page-image.png'
import './home-page.scss'

function HomePage() {
    return (
        <main className="home-page">
            <div className="home-page__inner page-shell">
                <section className="home-page__content">
                    <span className="eyebrow">Видеограф · свадьбы и события</span>
                    <h1>Сохраняю эмоции, к которым хочется возвращаться</h1>
                    <p className="home-page__description">
                        Меня зовут Алмаз Гимадиев. Я снимаю свадьбы, никахи,
                        семейные и репортажные истории — внимательно к людям,
                        живым эмоциям и тем мгновениям, которые нельзя повторить.
                    </p>
                    <div className="home-page__actions">
                        <Link className="button button_primary" to="/portfolio">
                            Смотреть работы
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                                <path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                        </Link>
                        <Link className="button button_secondary" to="/contacts">
                            Обсудить съёмку
                        </Link>
                    </div>
                    <p className="home-page__note">
                        <span />
                        Неподдельные чувства вместо постановочных улыбок
                    </p>
                </section>
                <div className="home-page__visual">
                    <div className="home-page__image-frame">
                        <img src={homeImage} alt="Видеограф Алмаз Гимадиев" />
                        <div className="home-page__caption">
                            <span>За каждым кадром</span>
                            <strong>настоящая история</strong>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default HomePage
