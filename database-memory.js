import { randomUUID } from "node:crypto"

export class DatabaseMemory {
    #videos = new Map()

    /**
     * List all videos in the database.
     * If a search parameter is provided, the results will be filtered by video title.
     * @param {string} [search] - Search parameter to filter results.
     * @returns {Array<object>} - Array of video objects with id and data properties.
     */
    list(search = '') {
        return Array.from(this.#videos.entries())
            .map(([id, data]) => ({ id, ...data }))
            .filter(({ title }) => search ? title.includes(search) : true);
    }

    create(video){
        const videoId = randomUUID()

        this.#videos.set(videoId, video)
    }

    update(id, video){
        this.#videos.set(id, video)
    }

    delete(id){
        this.#videos.delete(id)
    }

}