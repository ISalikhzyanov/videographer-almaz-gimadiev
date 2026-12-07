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
    updatedAt: string | null
    albums: VideoAlbum[]
    videos: VideoItem[]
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
        updatedAt: data.updatedAt || null,
        albums: data.albums,
        videos: data.videos,
    }
}
