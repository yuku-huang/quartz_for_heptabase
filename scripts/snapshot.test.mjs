import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateSnapshot, publishedImage } from './snapshot.mjs'
test('shared pictures resolve outside the garden prefix', () => {
    assert.equal(publishedImage('/blog/assets/photo.jpg','example.org/garden'), 'https://example.org/blog/assets/photo.jpg')
    assert.equal(publishedImage('https://example.org/original.png'), 'https://example.org/original.png')
    assert.throws(() => publishedImage('/blog/assets/photo.jpg'), /Missing garden base/)
})
const a = { id: '10000000-0000-4000-8000-000000000001', title: 'About', content: '{"type":"doc"}' }
const b = { ...a, id: '10000000-0000-4000-8000-000000000002', title: 'Story' }
const structure = { accessibleObjectMap: { cardInstance: [a,a,b].map(c => ({cardId:c.id})) } }
const check = (...cards) => validateSnapshot(structure, {data:{cards}})
test('same card on board twice produces one document', () => {
    assert.deepEqual(Object.values(check(a,b).cards), [a,b])
})
test('reject partial, unexpected, repeated, invalid or missing homepage', () => {
    for (const list of [[a], [a,a], [a,{...b,id:a.id.replace(/1$/, '3')}],
        [a,{...b,content:'{}'}], [{...a,title:'Home'},b], [a,{...b,title:'About'}]])
        assert.throws(() => check(...list))
})
