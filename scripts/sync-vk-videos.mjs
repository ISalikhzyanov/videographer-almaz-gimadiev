import { writeFile } from 'node:fs/promises'

const apiUrl = 'https://api.vk.com/method'
const apiVersion = '5.199'
const screenName = process.env.VK_SCREEN_NAME || 'almazgim'
const accessToken = process.env.VK_ACCESS_TOKEN
const outputUrl = new URL('../public/videos.json', import.meta.url)
const pageSize = 200

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function callVk(method, parameters, attempt = 1) {
    const url = new URL(`${apiUrl}/${method}`)
    url.search = new URLSearchParams({
        ...parameters,
        access_token: accessToken,
        v: apiVersion,
    }).toString()

    let response
    try {
        response = await fetch(url)
    } catch {
        throw new Error(`Не удалось связаться с VK API при вызове ${method}. Проверьте подключение к сети.`)
    }

    if (!response.ok) {
        if (attempt < 4 && (response.status === 429 || response.status >= 500)) {
            await delay(attempt * 500)
            return callVk(method, parameters, attempt + 1)
        }
        throw new Error(`VK API ${method} вернул HTTP ${response.status}.`)
    }

    const data = await response.json()
    if (data.error) {
        if (data.error.error_code === 6 && attempt < 4) {
            await delay(attempt * 500)
            return callVk(method, parameters, attempt + 1)
        }
        throw new Error(`VK API ${method}: ${data.error.error_msg} (код ${data.error.error_code}).`)
    }

    await delay(350)
    return data.response
}

async function resolveOwnerId() {
    const owner = await callVk('utils.resolveScreenName', { screen_name: screenName })
    if (!owner?.object_id) {
        throw new Error(`Не удалось определить владельца для адреса vk.com/${screenName}.`)
    }
    if (owner.type === 'user') {
        return owner.object_id
    }
    if (owner.type === 'group' || owner.type === 'page') {
        return -owner.object_id
    }
    throw new Error(`Адрес vk.com/${screenName} принадлежит не пользователю или сообществу.`)
}

async function getAll(method, parameters) {
    const items = []
    let offset = 0
    let total = 0

    do {
        const response = await callVk(method, {
            ...parameters,
            count: String(method === 'video.get' ? pageSize : 100),
            offset: String(offset),
        })
        const pageItems = response.items || []
        items.push(...pageItems)
        total = response.count || pageItems.length
        offset += pageItems.length
        if (pageItems.length === 0) {
            break
        }
    } while (offset < total)

    return items
}

function selectPreview(video) {
    const images = [...(video.image || []), ...(video.first_frame || [])]
    const largestImage = images
        .filter((image) => image.url && image.width && image.height)
        .sort((first, second) => second.width * second.height - first.width * first.height)[0]
    return largestImage?.url || null
}

function normalizeVideo(video) {
    return {
        id: `${video.owner_id}_${video.id}`,
        title: video.title?.trim() || 'Видео без названия',
        duration: Number(video.duration) || 0,
        previewImage: selectPreview(video),
        player: video.player,
        albumIds: [],
        date: Number(video.date) || 0,
    }
}

async function main() {
    if (!accessToken) {
        throw new Error('Не задан VK_ACCESS_TOKEN. Добавьте ключ в переменные окружения или GitHub Actions Secrets.')
    }

    const ownerId = await resolveOwnerId()
    const ownerParameters = { owner_id: String(ownerId) }
    const allVideos = await getAll('video.get', ownerParameters)
    const albums = await getAll('video.getAlbums', ownerParameters)

    const videos = new Map()
    for (const video of allVideos) {
        if (video.player) {
            const normalizedVideo = normalizeVideo(video)
            videos.set(normalizedVideo.id, normalizedVideo)
        }
    }

    const normalizedAlbums = []
    for (const album of albums) {
        const albumId = String(album.id)
        const albumVideos = await getAll('video.get', {
            ...ownerParameters,
            album_id: albumId,
        })
        for (const video of albumVideos) {
            if (!video.player) {
                continue
            }
            const id = `${video.owner_id}_${video.id}`
            if (!videos.has(id)) {
                videos.set(id, normalizeVideo(video))
            }
            const albumIds = videos.get(id).albumIds
            if (!albumIds.includes(albumId)) {
                albumIds.push(albumId)
            }
        }
        normalizedAlbums.push({ id: albumId, title: album.title })
    }

    const sortedVideos = [...videos.values()]
        .sort((first, second) => second.date - first.date)
        .map(({ date, ...video }) => video)
    const result = {
        updatedAt: new Date().toISOString(),
        albums: normalizedAlbums.sort((first, second) => first.title.localeCompare(second.title, 'ru')),
        videos: sortedVideos,
    }

    await writeFile(outputUrl, `${JSON.stringify(result, null, 2)}\n`, 'utf8')
    console.log(`Синхронизировано видео: ${sortedVideos.length}. Альбомов: ${normalizedAlbums.length}.`)
}

main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
})
