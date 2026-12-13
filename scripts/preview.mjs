// Preview only the committed sample content. No import, account or deployment.
process.env.GARDEN_PREVIEW = '1'
const port = process.env.PREVIEW_PORT || '8080'
const wsPort = process.env.PREVIEW_WS_PORT || '3001'
process.env.GARDEN_BASE_URL = 'localhost:' + port
const serve = process.argv.includes('--serve')
process.argv = [process.execPath, 'quartz', 'build', '--concurrency', '2']
if (serve) process.argv.push('--serve', '--port', port, '--wsPort', wsPort)
await import('../quartz/bootstrap-cli.mjs')
