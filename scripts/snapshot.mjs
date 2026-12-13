import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Quartz resolves bare paths under /garden/. Cached media lives beside it.
export function publishedImage(src, base) {
    if (!src.startsWith('/blog/assets/')) return src
    if (!base) throw new Error('Missing garden base for published assets')
    return new URL(src, 'https://' + base).href
}

export function validateSnapshot(structure, payload) {
    const instances = Object.values(structure?.accessibleObjectMap?.cardInstance ?? {})
    const ids = new Set(instances.map(row => row.cardId))
    const items = payload?.data?.cards
    if (!ids.size || !Array.isArray(items) || items.length !== ids.size)
        throw new Error('Incomplete snapshot')
    const cards = Object.create(null)
    for (const card of items) {
        if (!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(card.id) || !ids.delete(card.id))
            throw new Error('Unexpected or repeated card')
        if (JSON.parse(card.content)?.type !== 'doc') throw new Error('Invalid document')
        cards[card.id] = card
    }
    if (items.filter(card => card.title === 'About').length !== 1) throw new Error('Expected one About page')
    return { structure, cards }
}

export function readSnapshot(dir) {
    const read = name => JSON.parse(readFileSync(join(dir, name), 'utf8'))
    return validateSnapshot(read('structure.json'), read('snapshot.json'))
}
