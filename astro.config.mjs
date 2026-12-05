import { defineConfig } from 'astro/config';

export default defineConfig({
  // Domain alındığında burayı güncelle (ör. https://leya.art)
  site: 'https://example.com',
  // Önizleme için düz .html dosyaları üretilir (PREVIEW=1), canlı site klasör yapısını kullanır
  build: { format: process.env.PREVIEW ? 'file' : 'directory' },
});
