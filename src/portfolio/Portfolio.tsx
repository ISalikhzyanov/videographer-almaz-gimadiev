import VideoGallery from './VideoGallery.tsx'
import './portfolio.scss'

function Portfolio() {
    return (
        <main className="portfolio page-shell">
            <header className="portfolio__header">
                <span className="eyebrow">Портфолио</span>
                <h1>Истории, которые остаются с вами</h1>
                <p>
                    Свадьбы, никахи, семейные истории и другие работы.
                    Выберите альбом и посмотрите видео прямо на сайте.
                </p>
            </header>
            <VideoGallery />
        </main>
    )
}

export default Portfolio
