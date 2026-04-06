import { fal } from '@fal-ai/client'
import { readFile, writeFile } from 'fs/promises'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

fal.config({
  credentials: process.env.FAL_KEY
})

async function removeBg(inputFile, outputFile) {
  const bytes = await readFile(join(__dirname, '..', 'public', 'images', inputFile))
  const file = new File([bytes], inputFile, { type: 'image/png' })
  const url = await fal.storage.upload(file)
  console.log(`Uploaded ${inputFile}`)

  const result = await fal.subscribe('fal-ai/bria/background/remove', {
    input: { image_url: url },
    logs: false,
  })

  const responseData = result.data || result
  const imageUrl = responseData?.image?.url
  if (!imageUrl) { console.error('No image:', responseData); return }

  const response = await fetch(imageUrl)
  const buffer = await response.arrayBuffer()
  await writeFile(join(__dirname, '..', 'public', 'images', outputFile), Buffer.from(buffer))
  console.log(`Saved: ${outputFile}`)
}

async function main() {
  await removeBg('logo-b-1.png', 'logo.png')
}

main().catch(console.error)
