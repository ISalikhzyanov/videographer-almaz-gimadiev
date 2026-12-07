import { Modal } from 'antd'
import './video-modal.scss'

interface VideoModalProps {
    title: string
    player: string
    isOpen: boolean
    onClose: () => void
}

function VideoModal({ title, player, isOpen, onClose }: VideoModalProps) {
    return (
        <Modal
            className="video-modal"
            title={title}
            open={isOpen}
            onCancel={onClose}
            footer={null}
            closable={{ 'aria-label': 'Закрыть видео' }}
            centered
            width={960}
            destroyOnClose
        >
            {isOpen && (
                <div className="video-modal__player">
                    <iframe
                        src={player}
                        title={title}
                        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )}
        </Modal>
    )
}

export default VideoModal
