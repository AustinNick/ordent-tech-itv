# Simple Blog Application

Ini adalah proyek aplikasi blog sederhana yang mencakup desain UI/UX di Figma, pengembangan frontend menggunakan Next.js, dan integrasi dengan REST API publik.

## Tautan Proyek Figma

[Klik di sini](https://www.figma.com/design/bz2IlAUrSNkqyTvaUDCqQg/ITV?node-id=0-1&t=02DHmihVKB64vtdb-1)

### Cara Menjalankan Proyek

1. Clone repositori ini:
    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```
2. Install dependencies:

    ```bash
    npm install
    # atau
    yarn install
    ```

3. Jalankan aplikasi secara lokal:

    ```bash
    npm run dev
    # atau
    yarn dev
    ```

4. Buka browser dan akses `http://localhost:3000` untuk melihat aplikasi.

## Justifikasi Keputusan Teknis & Desain

### Pilihan Desain

Untuk desain di Figma, saya memilih layout responsif dengan grid fleksibel agar konten terlihat rapi di desktop maupun mobile. Skema warna saya pilih kombinasi netral dengan accent color terang (misal biru atau kuning) untuk menekankan elemen penting seperti tombol dan highlight post. Tujuannya agar user experience tetap nyaman, navigasi jelas, dan visual tetap modern tanpa terlalu ramai.

### Pilihan Teknologi

Saya memilih **Next.js** dibandingkan React biasa karena beberapa alasan:

-   Mendukung **Server-Side Rendering (SSR)** dan **Static Site Generation (SSG)** secara native, yang meningkatkan performa dan SEO.
-   Integrasi routing dan API yang lebih mudah dengan **App Router**.

Keuntungan yang saya rasakan: pengembangan lebih cepat, optimasi halaman lebih mudah, dan kode lebih terstruktur dibandingkan membuat setup routing, SSR, dan optimasi performa sendiri di React biasa.

### Tantangan

Tantangan terbesar dalam ide desain adalah **menyeimbangkan tampilan visual yang modern dengan fungsionalitas dan kenyamanan pengguna**.

-   Saya ingin tampilan post dan komentar terlihat rapi dan menarik, tapi tetap mudah dibaca di berbagai ukuran layar.
-   Menentukan **skema warna** yang cukup kontras untuk highlight tanpa membuat mata cepat lelah.
-   Membuat **hierarki visual** yang jelas: post, author, dan komentar harus tersusun logis namun tetap estetis.

Solusi saya adalah memanfaatkan **grid responsif, spacing konsisten, dan accent color yang lembut**. Selain itu, Tailwind CSS membantu menerapkan **shadow, hover effect, dan padding** sehingga desain tetap modern dan user-friendly.
