export const initialNotes = [
  {
    id: 1,
    title: "Fundamental HTML5 & Tag Semantik",
    course: "Pemrograman Web",
    semester: "1",
    summary:
      "Struktur dasar dokumen HTML5 dan fungsi tag semantik seperti header, nav, main, section, dan footer.",
    content:
      "Tag semantik menjelaskan peran tiap bagian halaman secara eksplisit kepada browser, mesin pencari (SEO), dan screen reader.\n\n1. <header>: area kepala halaman atau bagian atas.\n2. <nav>: kelompok tautan navigasi utama.\n3. <main>: konten inti yang unik pada halaman.\n4. <section>: pengelompokan topik atau bagian tematik.\n5. <footer>: informasi penutup, kontak, dan tautan tambahan.",
    tags: ["HTML5", "Semantik", "Web Dasar"],
    isBookmarked: true,
  },
  {
    id: 2,
    title: "Layouting Flexbox, CSS Grid & Tailwind Utility",
    course: "Pemrograman Web",
    semester: "1",
    summary:
      "Penerapan Flexbox untuk susunan satu arah, CSS Grid untuk tata letak multi-kolom, serta utility class Tailwind.",
    content:
      "Gunakan Flexbox ketika mengatur elemen sejajar dalam satu baris atau kolom, misalnya navbar dengan justify-between dan items-center.\n\nGunakan CSS Grid ketika mengatur pembagian kolom dan baris yang terukur, seperti footer tiga bagian atau grid kartu. Di Tailwind CSS, awalan seperti md: menerapkan aturan responsif mulai ukuran layar medium ke atas.",
    tags: ["CSS3", "Flexbox", "Grid", "Tailwind"],
    isBookmarked: false,
  },
  {
    id: 3,
    title: "Relasi Tabel, ERD & DDL PostgreSQL",
    course: "Basis Data",
    semester: "2",
    summary:
      "Transformasi diagram entitas-relasi ke skema tabel serta penerapan PRIMARY KEY, FOREIGN KEY, dan constraint DDL.",
    content:
      "Dalam perancangan basis data relasional, setiap entitas dipetakan menjadi tabel dengan PRIMARY KEY sebagai pengidentifikasi unik.\n\nRelasi antar tabel dijaga melalui FOREIGN KEY beserta aturan ON DELETE atau ON UPDATE agar data tetap konsisten saat terjadi perubahan.",
    tags: ["PostgreSQL", "SQL DDL", "ERD", "Basis Data"],
    isBookmarked: false,
  },
  {
    id: 4,
    title: "Struktur Data & Pemrograman Modular Python",
    course: "Algoritma & Pemrograman",
    semester: "1",
    summary:
      "Penggunaan list, dictionary, fungsi, dan modularisasi kode untuk aplikasi manajemen data terstruktur.",
    content:
      "Memecah program ke dalam fungsi dan modul terpisah memudahkan pengujian serta pemeliharaan kode.\n\nDictionary cocok untuk merepresentasikan record berpasangan kunci-nilai, sedangkan list dan tuple efektif untuk mengelola koleksi data berurutan.",
    tags: ["Python", "Struktur Data", "Modular"],
    isBookmarked: false,
  },
  {
    id: 5,
    title: "State (useState), Side Effect (useEffect) & Routing",
    course: "Pengembangan Frontend",
    semester: "3",
    summary:
      "Mengelola state interaktif, efek samping saat render/mount, serta navigasi multi-halaman menggunakan React Router.",
    content:
      "Gunakan useState untuk menyimpan data yang berubah akibat interaksi pengguna seperti counter, input pencarian, dan to-do list.\n\nGunakan useEffect dengan dependency array yang tepat untuk memuat data atau menyinkronkan efek samping, lalu hubungkan halaman melalui Routes dan Route di React Router.",
    tags: ["React", "useState", "useEffect", "Router"],
    isBookmarked: true,
  },
  {
    id: 6,
    title: "Pemodelan Sistem dengan UML & Git Workflow",
    course: "Rekayasa Perangkat Lunak",
    semester: "2",
    summary:
      "Menyusun alur kerja fitur dan diagram sistem serta mengelola riwayat perubahan kode menggunakan Git dan GitHub.",
    content:
      "Diagram UML membantu menyamakan pemahaman alur interaksi dan struktur modul sebelum tahap implementasi.\n\nDi sisi version control, gunakan commit yang jelas per perubahan fitur serta branch agar pengembangan tim berjalan rapi.",
    tags: ["UML", "Git", "GitHub", "RPL"],
    isBookmarked: false,
  },
];