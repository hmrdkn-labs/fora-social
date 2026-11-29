# SIG CN launch copy

## Review (v4)

- **Kata waktu `besok` dan `besok malam` rawan basi (Slide 3, Slide 4, `ig-feed`, IG, LinkedIn):** Jika unggahan tayang pada Senin 30 November, kata `besok` jadi keliru, termasuk di bilah ajakan bawah pada format gambar tunggal (`ig-feed`, `ig-story`, `li-link`) yang menarik judul Slide 4 secara langsung. Diganti ke tanggal eksplisit `Senin, 30 November` (dan `Senin, 30 November 2026` di Slide 3) agar tetap akurat baik diunggah Minggu maupun Senin.
- **Format gambar tunggal (`ig-feed`, `ig-story`, `li-link`) belum memuat tanggal launching:** Pada hasil render `ig-feed/sig-intro.png`, bilah bawah hanya menampilkan judul Slide 4 (`Mampir ke launching besok, ngobrol bareng kita.`) dan tautan Discord, sehingga pembaca yang melihat gambar tunggal tidak tahu kapan acaranya. Judul Slide 4 diubah ke `Datang ke launching Senin, 30 November.` agar baik slide penutup maupun gambar tunggal lulus uji 3 detik (apa, kapan, ke mana).
- **Kata `bareng` berulang di semua slide dan jadi widow line di Slide 1:** `bareng` muncul 5 kali di 4 slide (di 3 dari 4 judul), dan pada `ig-carousel/sig-intro-01.png` serta `ig-feed/sig-intro.png` kata `bareng!` jatuh sendirian di baris ke-4. Judul Slide 1 diubah ke `Study Club untuk belajar Cloud Native di Discord!` agar langsung memakai frasa pembuka yang tegas sekaligus menyebut platformnya, tanpa baris yatim maupun `bareng` berulang.
- **Keterangan `Jalan di Discord.` di Slide 1 terlalu samar bagi pembaca baru:** Bagi yang belum kenal FORA, `Jalan di Discord.` belum menjelaskan bentuk kegiatannya. Karena `di Discord` sudah masuk judul, baris ini diperjelas menjadi `Sesi belajar dan diskusi di voice channel.` agar langsung terbaca dalam 3 detik (dan selaras dengan ilustrasi gelombang suara di bawahnya).
- **Slide 2 punya potongan baris janggal dan kalimat pengisi bergaya AI:** Pada `ig-carousel/sig-intro-02.png` dan `x/sig-intro-02.png`, `Inference Engineering, Systems Engineering` terpotong menelantarkan `Engineering`, sementara baris ke-3 (`Semuanya nyambung, dari OS dan infra sampai jalankan model AI.`) adalah kalimat penutup bergaya AI yang memakai bilah biru sama seperti daftar topik. Diubah jadi 3 baris ringkas murni topik (`Linux · Cloud · Kubernetes`, `Inference Engineering`, `Systems Engineering`) agar kelima topik mudah dipindai tanpa terpotong. (Catatan tata letak: jika kelak ingin 1 topik per baris, batas 4 baris isi perlu dinaikkan jadi 5 atau memakai komponen tag/chip.)
- **Slide 3 terpotong di tengah kurung pada X dan mengulang `bareng`:** Pada `x/sig-intro-03.png`, `How AI Model Works (bagian 1 seri Inference Engineering) bareng Mustafa.` terputus antara `bagian` dan `1`. Tanggal dipindah ke judul (`Mulai Senin, 30 November 2026.`), baris 1 diringkas jadi `Launching, 19.00 WIB di Discord.`, dua sesi lanjutan diringkas dengan nama pemandu di dalam kurung, dan baris ke-4 menegaskan `Tanggal dua sesi setelah launching menyusul.`
- **Nada Slide 4 (`nimbrung ... bebas`) dan LinkedIn (`buat`/`mampir` campur `berpartisipasi`) belum seragam:** Isi Slide 4 dirapikan menjadi `Masuk ke voice channel general, 19.00 WIB.` dan `Mau dengerin dulu atau langsung ikut diskusi, silakan.` Pada LinkedIn, nada disatukan ke bahasa profesional-hangat tanpa campuran slang dan kalimat kaku.
- **Caption IG dan LinkedIn masih mengulang slide 1–4 berurutan; tweet X rawan disalahpahami waktunya:** Caption IG dan LinkedIn v3 menyalin alur Slide 1–4 paragraf demi paragraf; kini dipadatkan jadi 3 bagian dengan baris pembuka yang langsung memuat inti (apa, siapa, kapan) sambil tetap menyebut nama lengkap pemandu sekali. Di X, v3 belum menyebut tanggal `30 Nov` dan frasa `lalu` bisa disangka tiga sesi berjalan di malam yang sama; diperbaiki menjadi `Launching Senin 30 Nov 19.00 WIB. Menyusul: ...` (270 karakter dengan URL dihitung 23).

## Review (v3)

- **Hook lama terlalu sempit:** `CrashLoopBackOff jam 2 pagi, nanya ke siapa?` hanya kena ke orang yang sudah pegang Kubernetes dan memakai pola pertanyaan retoris. Diganti langsung dengan `Study Club buat belajar Cloud Native bareng!` supaya pembaca yang belum kenal FORA langsung paham dalam 3 detik.
- **Alur 4 slide dibuat saling menjawab:** Slide 1 mengenalkan siapa kita (FORA / Forum Rangkai SIG CN, study club Cloud Native di Discord), Slide 2 menjawab belajar apa (5 topik inti), Slide 3 menjawab kapan mulai dan sesi lanjutan, Slide 4 menjawab cara ikut.
- **Slide 2 dipangkas agar mudah dipindai:** Versi lama mencampur definisi grup, format, dan target peserta dalam satu slide. Sekarang fokus ke lima topik (`Linux, Cloud, Kubernetes, Inference Engineering, Systems Engineering`) plus satu baris pendek yang mengikat semuanya.
- **Agenda di Slide 3 disusun sesuai urutan waktu:** Launching ditaruh paling depan (`Senin, 30 November 2026, 19.00 WIB`), lalu `Kubestronaut Study Session` (Dika, Hamzah), lalu `"How AI Model Works"` bagian 1 seri Inference Engineering (Mustafa). Keterangan `menyusul` ditulis sekali untuk dua sesi setelah launching.
- **Fakta di luar brief dibuang:** Nama Ammar, rincian lima kode sertifikasi CNCF, rujukan IDSW, keterangan `habis isya`, dan kata `pertama` dihapus agar copy tetap ringkas dan akurat.
- **Gaya AI dan pemanis dibersihkan:** Kata `tongkrongan`, kalimat pengisi seperti `kayak bareng teman sendiri`, dan jangkauan peserta (`mahasiswa ... atau engineer on call`) dibuang. Tidak ada pertanyaan retoris, pola tiga serangkai, em-dash, emoji, atau tanda seru beruntun.
- **Slide 4 ditulis seperti ajakan orang, bukan tombol CTA:** Langsung menyebut jam, voice channel `general`, link Discord, dan pilihan mau dengerin dulu atau ikut diskusi tanpa meyakinkan berulang kali.
- **Semua batas format aman:** Kicker 1–2 kata, headline 6–7 kata, body maksimal 4 baris (maksimal 11 kata per baris), IG 105 kata dengan baris pembuka yang berdiri sendiri, X 268 karakter (<= 270), dan LinkedIn 114 kata.

## Image 1

- **Kicker:** SIG CN
- **Headline:** Study Club untuk belajar Cloud Native di Discord!
- **Body:**
  - FORA (Forum Rangkai) Special Interest Group: Cloud Native.
  - Sesi belajar dan diskusi di voice channel.

## Image 2

- **Kicker:** Topik bahasan
- **Headline:** Lima topik yang kita pelajari.
- **Body:**
  - Linux · Cloud · Kubernetes
  - Inference Engineering
  - Systems Engineering

## Image 3

- **Kicker:** Agenda terdekat
- **Headline:** Mulai Senin, 30 November 2026.
- **Body:**
  - Launching, 19.00 WIB di Discord.
  - Kubestronaut Study Session (Dika, Hamzah).
  - How AI Model Works, bagian 1 seri Inference Engineering (Mustafa).
  - Tanggal dua sesi setelah launching menyusul.

## Image 4

- **Kicker:** Undangan
- **Headline:** Datang ke launching Senin, 30 November.
- **Body:**
  - Masuk ke voice channel general, 19.00 WIB.
  - Mau dengerin dulu atau langsung ikut diskusi, silakan.
  - discord.gg/rSepJu7Wb

## Instagram caption

```text
Study Club untuk belajar Cloud Native! FORA (Forum Rangkai) membuka Special Interest Group: Cloud Native (SIG CN), mulai launching Senin, 30 November 2026 jam 19.00 WIB di Discord.

Bahasan utamanya Linux, Cloud, Kubernetes, Inference Engineering, dan Systems Engineering. Setelah launching, ada Kubestronaut Study Session bersama Dika (Azzam Muhammadi Rizqun Karima) dan Hamzah Chairil Salim, lalu "How AI Model Works", bagian 1 seri Inference Engineering, bersama Mustafa Zaki Assegaf. Tanggal dua sesi itu menyusul.

Masuk ke voice channel general lewat discord.gg/rSepJu7Wb (link di bio). Mau dengerin dulu atau langsung ikut diskusi, silakan.

#SIGCN #CloudNative #Kubernetes #DevOpsIndonesia
```

## X caption

```text
Study Club Cloud Native! FORA SIG CN: Linux, Cloud, Kubernetes, Inference & Systems Engineering.

Launching Senin 30 Nov 19.00 WIB. Menyusul: Kubestronaut Study Session (Dika, Hamzah) & How AI Model Works (Mustafa).

Voice channel general: https://discord.gg/rSepJu7Wb #SIGCN
```

Character count: 270 characters (URL counted as 23).

## LinkedIn caption

```text
FORA (Forum Rangkai) membuka SIG CN (Special Interest Group: Cloud Native), study club untuk belajar Cloud Native di Discord. Launching berlangsung Senin, 30 November 2026 pukul 19.00 WIB.

Lima topik utamanya: Linux, Cloud, Kubernetes, Inference Engineering, dan Systems Engineering. Setelah launching, agenda berikutnya ada Kubestronaut Study Session bersama Dika (Azzam Muhammadi Rizqun Karima) dan Hamzah Chairil Salim, serta "How AI Model Works", bagian 1 dari seri Inference Engineering, bersama Mustafa Zaki Assegaf. Tanggal kedua sesi itu menyusul.

Silakan datang untuk mendengarkan dulu atau langsung ikut berdiskusi di voice channel general lewat https://discord.gg/rSepJu7Wb.

#CloudNative #Kubernetes #DevOpsIndonesia
```
