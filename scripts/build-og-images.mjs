/**
 * Собирает og.jpg 1200×630 для каждого кейса из его cover.jpg.
 *
 * Обложки у кейсов разных пропорций (от 4:3 до 16:9), а twitter:card заявлен
 * summary_large_image — соцсети режут такую картинку по своему усмотрению.
 * Поэтому обложка вписывается в кадр целиком, а поля заполняются размытой
 * увеличенной версией её же.
 *
 * Готовые og.jpg не трогаем: собирается только то, что нужно.
 *
 * Запуск:
 *   node scripts/build-og-images.mjs              — кейсы без og.jpg или с cover.jpg новее og.jpg
 *   node scripts/build-og-images.mjs <slug> ...   — только указанные кейсы
 *   node scripts/build-og-images.mjs --all        — все кейсы заново
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ARTICLES_DIR = 'public/images/articles';
const DATA_DIR = 'src/data/articles';
const WIDTH = 1200;
const HEIGHT = 630;

const args = process.argv.slice(2);
const all = args.includes('--all');
const requested = args.filter((a) => !a.startsWith('--'));

// Только папки, за которыми стоит реальный кейс: в public/images/articles
// лежат ещё и остатки от снятых с публикации статей.
const cases = fs
  .readdirSync(ARTICLES_DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .filter(
    (slug) =>
      fs.existsSync(path.join(ARTICLES_DIR, slug, 'cover.jpg')) &&
      fs.existsSync(path.join(DATA_DIR, `${slug}.ts`)),
  );

for (const slug of requested) {
  if (!cases.includes(slug)) {
    console.error(`${slug}: нет кейса с cover.jpg в ${ARTICLES_DIR}`);
    process.exit(1);
  }
}

/** og.jpg нет или он старше cover.jpg — значит, обложку заменили после сборки. */
function isStale(slug) {
  const og = path.join(ARTICLES_DIR, slug, 'og.jpg');
  if (!fs.existsSync(og)) return true;
  const cover = path.join(ARTICLES_DIR, slug, 'cover.jpg');
  return fs.statSync(cover).mtimeMs > fs.statSync(og).mtimeMs;
}

const slugs = all ? cases : requested.length ? requested : cases.filter(isStale);

let built = 0;
for (const slug of slugs) {
  const cover = path.join(ARTICLES_DIR, slug, 'cover.jpg');
  const target = path.join(ARTICLES_DIR, slug, 'og.jpg');

  // Фон: обложка, растянутая на весь кадр, размытая и притемнённая.
  const background = await sharp(cover)
    .resize(WIDTH, HEIGHT, { fit: 'cover' })
    .blur(40)
    .modulate({ brightness: 0.75 })
    .toBuffer();

  // Передний план: обложка целиком, ничего не обрезается.
  const foreground = await sharp(cover)
    .resize(WIDTH, HEIGHT, { fit: 'inside', withoutEnlargement: false })
    .toBuffer();

  await sharp(background)
    .composite([{ input: foreground, gravity: 'center' }])
    .jpeg({ quality: 86, progressive: true, mozjpeg: true })
    .toFile(target);

  const { size } = fs.statSync(target);
  console.log(`${slug.padEnd(32)} og.jpg  ${(size / 1024).toFixed(0)} КБ`);
  built++;
}

console.log(`\nСобрано: ${built}`);
