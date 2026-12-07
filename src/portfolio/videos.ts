export interface VideoItem {
    id: string
    title: string
    duration: number
    previewImage: string | null
    player: string
    albumIds: string[]
}

export interface VideoAlbum {
    id: string
    title: string
}

export interface VideosData {
    albums: VideoAlbum[]
    videos: VideoItem[]
}

function resolvePreviewUrl(previewImage: string | null) {
    if (!previewImage || /^https?:\/\//.test(previewImage)) {
        return previewImage
    }
    return `${import.meta.env.BASE_URL}${previewImage.replace(/^\//, '')}`
}

export async function loadVideos(): Promise<VideosData> {
    const response = await fetch(`${import.meta.env.BASE_URL}videos.json`, {
        cache: 'no-cache',
    })
    if (!response.ok) {
        throw new Error('Не удалось загрузить список видео')
    }

    const data = await response.json() as Partial<VideosData>
    if (!Array.isArray(data.videos) || !Array.isArray(data.albums)) {
        throw new Error('Список видео имеет неверный формат')
    }

    return {
        albums: data.albums,
        videos: data.videos.map((video) => ({
            ...video,
            previewImage: resolvePreviewUrl(video.previewImage),
        })),
    }
}
