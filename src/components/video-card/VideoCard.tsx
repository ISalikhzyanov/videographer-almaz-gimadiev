import { useState } from 'react'
import VideoModal from '../video-modal/VideoModal.tsx'
import './video-card.scss'

interface VideoCardProps {
    title: string
    player: string
    previewImage: string | null
    duration: number
}

function formatDuration(duration: number) {
    const hours = Math.floor(duration / 3600)
    const minutes = Math.floor((duration % 3600) / 60)
    const seconds = duration % 60

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }
    return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function VideoCard({ title, player, previewImage, duration }: VideoCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            <button
                className="video-card"
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label={`Смотреть видео: ${title}`}
            >
                <span className="video-card__preview">
                    <span className="video-card__placeholder">Видео</span>
                    {previewImage && (
                        <img
                            src={previewImage}
                            alt=""
                            loading="lazy"
                            onError={(event) => {
                                event.currentTarget.hidden = true
                            }}
                        />
                    )}
                    <span className="video-card__overlay" />
                    <span className="video-card__play" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M9 7.5v9l7-4.5-7-4.5Z" fill="currentColor" />
                        </svg>
                    </span>
                    {duration > 0 && (
                        <span className="video-card__duration">{formatDuration(duration)}</span>
                    )}
                </span>
                <span className="video-card__content">
                    <span className="video-card__title">{title}</span>
                    <span className="video-card__action">Смотреть видео</span>
                </span>
            </button>
            <VideoModal
                title={title}
                player={player}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    )
}

export default VideoCard
