# Stasiun Kecil — Satu Peron Berbohong!

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/RizqiAlm/best-spot-the-difference-game-20261216-0400/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/RizqiAlm/best-spot-the-difference-game-20261216-0400/reward.svg)

Entry untuk bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) di make.fun.

Dua peron nyaris sama. Satu di antaranya berbohong.

Game spot-the-difference berlatar kota kecil Nusantara: stasiun fajar dengan
jam raksasa, pelabuhan jukung, sawah terasering, warung kopi, kebun teh,
pasar malam, bengkel becak, dan dermaga senja. Setiap pasangan gambar
menyembunyikan perbedaan yang adil tapi tidak kentara — jarum jam yang
bergeser, kucing yang hilang dari jendela kereta, satu huruf di papan
keberangkatan, burung yang kurang satu di kabel.

## Cara main

- Pilih gambar dari album, lalu klik perbedaan yang kamu temukan di panel
  mana pun. Temuan ditandai cincin oranye di **kedua** panel.
- **Lensa kaca pembesar** kuningan mengikuti mouse (atau tombol panah +
  Enter) dan memperbesar detail di bawahnya.
- **FOCUS** adalah nyawamu: klik salah dan petunjuk mengurasnya, temuan
  benar mengisinya lagi. FOCUS pulih perlahan selama berburu.
- **Streak ×1–×5**: temuan beruntun melipatgandakan skor; satu klik salah
  memutusnya.
- **HINT** (tombol atau tombol H) menghabiskan FOCUS dan menyempitkan
  cincin petunjuk dalam tiga tahap ke satu perbedaan.
- Tiga kesulitan: **Santai** (8 perbedaan, tanpa jam), **Peron** (semua
  perbedaan, 4 menit), **Ramai** (semua perbedaan, 2,5 menit, klik lebih
  ketat). Bintang per gambar tersimpan lokal di browser.
- Suara seluruhnya disintesis WebAudio: denting temuan yang naik mengikuti
  streak, peluit kereta jauh, dan burung fajar. Tanpa file eksternal,
  tanpa network — game berjalan sepenuhnya offline.

## Menjalankan lokal

```sh
node serve.ts
# buka http://localhost:8080
```

Screenshot deterministik untuk keperluan dokumentasi tersedia lewat query
`?shot=cover`, `?shot=hint`, `?shot=album`, dan `?shot=clear` (lihat
`shots.json`).

## Struktur source

- `game/src/main.js` — loop, layar album/perburuan/selesai, lensa, FOCUS,
  streak, hint, input keyboard + mouse.
- `game/src/paint-kit.js` — kuas canvas bersama (gradien, bayangan, orang,
  pohon, properti) untuk semua scene.
- `game/src/scene-station.js` — Stasiun Kecil (scene pembuka).
- `game/src/scene-harbor.js` — Pelabuhan Jukung.
- `game/src/scene-fields.js` — Sawah Terasering & Kebun Teh.
- `game/src/scene-town.js` — Warung Kopi & Pasar Malam.
- `game/src/scene-workshop.js` — Bengkel Becak & Dermaga Senja (final).
- `game/src/scenes.js` — registri album dan tingkat kesulitan.
- `game/src/audio-synth.js` — semua suara, disintesis WebAudio.
- `main.ts` — menyalin `game/` + `screenshots/` ke output dan menulis
  dossier dengan `vendor/makefun-game.ts` dari kit.

Lisensi: lihat `LICENSE`.
