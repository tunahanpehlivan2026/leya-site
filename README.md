# Leya — Resim sitesi

Astro ile yapılmış statik portfolyo sitesi.

## Yayına alma (bir kerelik)
1. Bu klasörü GitHub'da yeni bir repo'ya yükle.
2. Cloudflare → Workers & Pages → Create → Pages → **Connect to Git** → repo'yu seç.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
3. Domain: Cloudflare → Domain Registration'dan al → Pages projesi → **Custom domains** → ekle.
4. `astro.config.mjs` içindeki `site` adresini gerçek domain ile değiştir.

## Yeni eser ekleme
**Kolay yol (Pages CMS):** https://app.pagescms.org → GitHub ile giriş → repo'yu seç → *Eserler* → *Add an entry*. Görseli yükle, adını yaz, kaydet. 1–2 dakika içinde sitede.
Arkadaşını da Pages CMS içinden davet edebilirsin; GitHub bilmesine gerek yok.

**Elle:** `src/assets/eserler/` klasörüne görseli koy, `src/content/eserler/` altına şu şekilde bir `.md` dosyası ekle:

```md
---
title: "Eserin adı"
image: ../../assets/eserler/dosya-adi.jpg
year: 2026
technique: "Tuval üzerine akrilik"
size: "50x70 cm"
order: 10
sold: false
---
```

Görseller build sırasında otomatik küçültülür ve WebP'ye çevrilir; telefondan çekilen büyük fotoğraflar sorun değil.

## İletişim bilgileri
`src/data/site.json` (veya Pages CMS → *Site bilgileri*).

## Lokal geliştirme
```
npm install
npm run dev
```
