import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const width = 320;
const height = 224;

function twoColor(pixels: Buffer) {
  const rgb = Buffer.alloc(width * height * 3);
  for (let i = 0; i < pixels.length; i++) {
    rgb.writeUIntBE(pixels[i] >= 145 ? 0xffffff : 0x5d0fca, i * 3, 3);
  }
  return rgb;
}

async function preparePhoto(file: string) {
  const pixels = await sharp(file)
    .autoOrient()
    .resize(width, height, { fit: 'cover' })
    .flatten({ background: 'white' })
    .greyscale()
    .normalise({ lower: 3, upper: 97 })
    .sharpen()
    .raw()
    .toBuffer();

  const png = await sharp(twoColor(pixels), { raw: { width, height, channels: 3 } })
    .png({ palette: true, colours: 2, dither: 0 })
    .toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

async function readPhotos(folder: string) {
  const files = await readdir(folder, { withFileTypes: true });
  const names = files
    .filter((file) => file.isFile() && /\.(jpe?g|png|webp|avif)$/i.test(file.name))
    .map((file) => file.name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

  const photos: string[] = [];
  for (const name of names) {
    try {
      photos.push(await preparePhoto(join(folder, name)));
    } catch (error) {
      console.warn(`Skipping unreadable channel photo: ${name}`, error);
    }
  }
  return photos;
}

export async function loadChannels() {
  const folder = join(process.cwd(), 'src/assets/channels');
  const photos = await readPhotos(folder);
  if (photos.length) return { photos, examples: false };
  return { photos: await readPhotos(join(folder, 'examples')), examples: true };
}
