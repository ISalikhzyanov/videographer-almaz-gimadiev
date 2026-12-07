import { useEffect, useState } from 'react'
import VideoCard from '../components/video-card/VideoCard.tsx'
import { loadVideos } from './videos.ts'
import type { VideosData } from './videos.ts'

const communityUrl = 'https://vk.com/almazgim'

function VideoGallery() {
    const [data, setData] = useState<VideosData | null>(null)
    const [hasError, setHasError] = useState(false)
    const [activeAlbum, setActiveAlbum] = useState('all')

    useEffect(() => {
        let isActive = true

        loadVideos()
            .then((videosData) => {
                if (isActive) {
                    setData(videosData)
                }
            })
            .catch(() => {
                if (isActive) {
                    setHasError(true)
                }
            })

        return () => {
            isActive = false
        }
    }, [])

    if (hasError) {
        return (
            <div className="portfolio__message" role="alert">
                <h2>Не удалось загрузить видео</h2>
                <p>Обновите страницу или посмотрите работы в сообществе ВКонтакте.</p>
                <a href={communityUrl} target="_blank" rel="noreferrer">Открыть сообщество</a>
            </div>
        )
    }

    if (!data) {
        return <p className="portfolio__loading" role="status">Загружаем видео…</p>
    }

    if (data.videos.length === 0) {
        return (
            <div className="portfolio__message">
                <h2>Видео скоро появятся</h2>
                <p>Работы уже можно посмотреть в сообществе Алмаза ВКонтакте.</p>
                <a href={communityUrl} target="_blank" rel="noreferrer">Смотреть во ВКонтакте</a>
            </div>
        )
    }

    const availableAlbums = data.albums.filter((album) =>
        data.videos.some((video) => video.albumIds.includes(album.id)),
    )
    const visibleVideos = activeAlbum === 'all'
        ? data.videos
        : data.videos.filter((video) => video.albumIds.includes(activeAlbum))

    return (
        <>
            {availableAlbums.length > 0 && (
                <div className="portfolio__filters" role="group" aria-label="Фильтр по альбомам">
                    <button
                        type="button"
                        className={activeAlbum === 'all' ? 'portfolio__filter portfolio__filter_active' : 'portfolio__filter'}
                        aria-pressed={activeAlbum === 'all'}
                        onClick={() => setActiveAlbum('all')}
                    >
                        Все работы
                    </button>
                    {availableAlbums.map((album) => (
                        <button
                            type="button"
                            className={activeAlbum === album.id ? 'portfolio__filter portfolio__filter_active' : 'portfolio__filter'}
                            aria-pressed={activeAlbum === album.id}
                            onClick={() => setActiveAlbum(album.id)}
                            key={album.id}
                        >
                            {album.title}
                        </button>
                    ))}
                </div>
            )}
            <div className="portfolio__grid">
                {visibleVideos.map((video) => (
                    <VideoCard
                        key={video.id}
                        title={video.title}
                        player={video.player}
                        previewImage={video.previewImage}
                        duration={video.duration}
                    />
                ))}
            </div>
        </>
    )
}

export default VideoGallery
