// Preview only the committed sample content. No import, account or deployment.
process.env.GARDEN_PREVIEW = '1'
process.env.GARDEN_BASE_URL = 'localhost:8080'
const serve = process.argv.includes('--serve')
process.argv = [process.execPath, 'quartz', 'build', '--concurrency', '2']
if (serve) process.argv.push('--serve')
await import('../quartz/bootstrap-cli.mjs')
