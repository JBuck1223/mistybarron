import { fal } from '@fal-ai/client'
import { writeFile } from 'fs/promises'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

fal.config({
  credentials: process.env.FAL_KEY
})

async function downloadImage(url, filename) {
  const response = await fetch(url)
  const buffer = await response.arrayBuffer()
  const outputPath = join(__dirname, '..', 'public', 'images', filename)
  await writeFile(outputPath, Buffer.from(buffer))
  console.log(`  Saved: public/images/${filename}`)
}

const variations = [
  {
    name: 'logo-a',
    prompt: 'A clean, elegant logo mark for a children\'s book author and mindset brand called "Misty Barron". The logo should feature an open book with magical sparkles and stars rising from its pages, forming a gentle swirl. Soft watercolor-inspired style with lavender purple, warm gold, and soft sage green accents. Whimsical but sophisticated. Clean lines suitable for a modern author brand. White/transparent background. Minimal, memorable, logo quality.',
  },
  {
    name: 'logo-b',
    prompt: 'An elegant minimalist logo icon for a publishing and personal growth brand. A stylized letter M or MB monogram integrated with a subtle open book shape and small sparkle/star elements. Colors: soft lavender purple and warm gold on white background. Modern, clean, feminine but not overly girly. Sophisticated and warm. Suitable for print and web. Flat design, no gradients, crisp edges.',
  },
  {
    name: 'logo-c',
    prompt: 'A beautiful logo mark for "Misty Barron" - an author and mindset brand for children and parents. Features a gentle dandelion with seeds floating away transforming into tiny stars and sparkles. Represents wishes, imagination, and planting beliefs. Soft lavender, warm amber gold, and sage green. Delicate but confident linework. Modern minimalist style. White background. Logo quality illustration.',
  },
]

async function generateLogo(variation) {
  console.log(`\nGenerating: ${variation.name}...`)
  const result = await fal.subscribe('fal-ai/nano-banana-2', {
    input: {
      prompt: variation.prompt,
      aspect_ratio: '1:1',
      num_images: 2,
      output_format: 'png',
      enable_safety_checker: false,
    },
    logs: false,
  })

  const responseData = result.data || result
  const images = responseData?.images || []
  console.log(`  Got ${images.length} images`)

  for (let i = 0; i < images.length; i++) {
    if (images[i]?.url) {
      await downloadImage(images[i].url, `${variation.name}-${i + 1}.png`)
    }
  }
}

async function main() {
  console.log('=== Misty Barron Logo Generation ===\n')
  for (const v of variations) {
    await generateLogo(v)
  }
  console.log('\nDone!')
}

main().catch(console.error)
