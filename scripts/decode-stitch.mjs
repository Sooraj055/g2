// usage: node scripts/decode-stitch.mjs <downloaded.json> <out file>
import fs from 'node:fs'
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
fs.writeFileSync(process.argv[3], Buffer.from(d.image, 'base64')); console.log(d.imageMetadata)
