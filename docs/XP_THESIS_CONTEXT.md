# GTFS-Web — Comprehensive XP Methodology Context
## Dokumen Konteks Metodologi Extreme Programming untuk Tugas Akhir

**Judul Sistem**: GTFS-Web — Platform Manajemen Data Angkutan Kota Berbasis Web  
**Domain**: Angkutan Kota Kabupaten Purbalingga  
**Metodologi**: Extreme Programming (XP)  
**Penulis**: Destu Cikal  
**Institusi**: Tugas Akhir / Skripsi  
**Tanggal**: 30 Mei 2026

---

## DAFTAR ISI

1. [Latar Belakang & Pernyataan Masalah](#1-latar-belakang--pernyataan-masalah)
2. [Visi & Tujuan Sistem](#2-visi--tujuan-sistem)
3. [Domain: Angkutan Kota Kabupaten Purbalingga](#3-domain-angkutan-kota-kabupaten-purbalingga)
4. [Kerangka Metodologi Extreme Programming (XP)](#4-kerangka-metodologi-extreme-programming-xp)
5. [Planning Game — Release Plan](#5-planning-game--release-plan)
6. [Iteration Plans (Rencana Iterasi)](#6-iteration-plans-rencana-iterasi)
7. [System Metaphor (Metafora Sistem)](#7-system-metaphor-metafora-sistem)
8. [User Stories (Kartu Cerita Pengguna)](#8-user-stories-kartu-cerita-pengguna)
9. [Acceptance Criteria (Kriteria Penerimaan)](#9-acceptance-criteria-kriteria-penerimaan)
10. [CRC Cards (Class-Responsibility-Collaborator)](#10-crc-cards-class-responsibility-collaborator)
11. [Coding Standards (Standar Kode)](#11-coding-standards-standar-kode)
12. [Acceptance Tests (Pengujian Penerimaan)](#12-acceptance-tests-pengujian-penerimaan)
13. [Arsitektur Teknis Sistem](#13-arsitektur-teknis-sistem)
14. [Entity Relationship Diagram (ERD)](#14-entity-relationship-diagram-erd)
15. [Data Flow Diagram (Aliran Data)](#15-data-flow-diagram-aliran-data)
16. [Persyaratan Fungsional & Non-Fungsional](#16-persyaratan-fungsional--non-fungsional)
17. [Personas (Profil Pengguna)](#17-personas-profil-pengguna)
18. [Use Cases (Kasus Penggunaan)](#18-use-cases-kasus-penggunaan)
19. [Skenario Data Purbalingga (Dummy)](#19-skenario-data-purbalingga-dummy)
20. [Retrospektif Pengembangan](#20-retrospektif-pengembangan)

---

## 1. Latar Belakang & Pernyataan Masalah

### 1.1 Latar Belakang

Kabupaten Purbalingga, Jawa Tengah, memiliki jaringan angkutan kota (angkot) yang melayani warga di berbagai kecamatan dan titik-titik strategis seperti pasar, terminal, sekolah, dan fasilitas pemerintahan. Namun, pengelolaan data rute, jadwal, dan posisi armada masih dilakukan secara konvensional — menggunakan spreadsheet, papan pengumuman, atau pengetahuan operasional turun-temurun dari pengemudi.

Ketidaktersediaan data digital yang terstruktur menyebabkan beberapa permasalahan nyata:

1. **Penumpang** tidak memiliki akses informasi rute yang akurat dan terkini.
2. **Dinas Perhubungan** kesulitan melakukan perencanaan jaringan berbasis data.
3. **Integrasi dengan platform pihak ketiga** (Google Maps, OpenTripPlanner) tidak dapat dilakukan karena data tidak dalam format standar.
4. **Pemantauan armada** secara real-time tidak tersedia untuk pengambilan keputusan operasional.

### 1.2 Pernyataan Masalah

> *Bagaimana merancang dan membangun sistem manajemen data angkutan kota berbasis web yang mampu memproduksi data berformat GTFS (General Transit Feed Specification) serta menyediakan visualisasi peta real-time, dengan menggunakan metodologi Extreme Programming (XP)?*

### 1.3 Hipotesis Solusi

GTFS-Web menjawab masalah ini dengan menyediakan:
- **CMS Dashboard** — ruang kerja GIS berbasis web untuk operator transit memasukkan dan mengelola data rute, halte, dan jadwal.
- **Web Viewer** — peta publik real-time untuk penumpang melihat posisi armada dan rute aktif.
- **GTFS Export** — ekspor bundle ZIP yang sesuai standar GTFS untuk integrasi platform pihak ketiga.
- **GTFS Realtime Feed** — endpoint protobuf untuk posisi kendaraan live.

---

## 2. Visi & Tujuan Sistem

### Visi

*"Memberikan Dinas Perhubungan dan operator angkutan kota Kabupaten Purbalingga sebuah alat manajemen transit berbasis web yang sederhana, terbuka, dan menghasilkan data berstandar internasional, sehingga informasi rute dan jadwal dapat diakses oleh seluruh warga melalui platform digital."*

### Tujuan Utama

| # | Tujuan | Prioritas |
|---|--------|-----------|
| G1 | Memungkinkan operator non-teknis mengelola data GTFS lengkap via UI web | Wajib |
| G2 | Mengekspor bundle GTFS yang sesuai spesifikasi | Wajib |
| G3 | Menampilkan posisi armada live di peta publik | Wajib |
| G4 | Menyediakan antarmuka peta publik untuk penumpang | Wajib |
| G5 | Mendukung konstruksi jalur rute mengikuti jaringan jalan (road-snapping) | Sebaiknya Ada |
| G6 | Mendukung multi-operator dalam satu instalasi | Sebaiknya Ada |
| G7 | Menyediakan UI high-density berbasis keyboard untuk pengguna mahir | Opsional |

---

## 3. Domain: Angkutan Kota Kabupaten Purbalingga

### 3.1 Profil Wilayah

**Kabupaten Purbalingga** adalah kabupaten di Provinsi Jawa Tengah dengan ibu kota di Kecamatan Purbalingga. Dengan jumlah penduduk sekitar 1 juta jiwa (2024), kabupaten ini memiliki beberapa titik pusat aktivitas yang dilayani angkutan kota:

| Titik Kunci | Fungsi | Koordinat (Approx.) |
|-------------|--------|---------------------|
| Terminal Purbalingga | Titik awal/akhir rute utama | -7.3966°, 109.3585° |
| Alun-Alun Purbalingga | Pusat kota, transit penumpang | -7.3881°, 109.3633° |
| Pasar Segamas | Pasar utama, volume penumpang tinggi | -7.3905°, 109.3615° |
| Patung Knalpot | Landmark ikonik kota, titik persimpangan | -7.3930°, 109.3600° |
| RSUD Goeteng Taroenadibrata | Rumah sakit umum daerah | -7.3850°, 109.3680° |
| GOR Goentoer Darjono | Pusat olahraga, event | -7.3800°, 109.3560° |
| SMA N 1 Purbalingga | Pusat pendidikan | -7.3910°, 109.3640° |
| Simpang Lima Purbalingga | Persimpangan strategis | -7.3895°, 109.3620° |

### 3.2 Rute Angkutan Kota yang Dimodelkan (Data Dummy)

Sistem ini memodelkan jaringan angkutan kota Purbalingga dengan trayek-trayek berikut:

#### Rute K1 — Terminal ↔ Alun-Alun
| Atribut | Nilai |
|---------|-------|
| Kode | K1 |
| Nama Panjang | Terminal Purbalingga – Alun-Alun |
| Warna | #0055AA (biru) |
| Tipe | Bus (GTFS route_type = 3) |
| Operator | Trans Purbalingga |
| Halte | Terminal → Patung Knalpot → Pasar Segamas → Alun-Alun |
| Jarak | ±1.8 km |

#### Rute K2 — Terminal ↔ RSUD
| Atribut | Nilai |
|---------|-------|
| Kode | K2 |
| Nama Panjang | Terminal Purbalingga – RSUD Goeteng |
| Warna | #E53935 (merah) |
| Tipe | Bus (GTFS route_type = 3) |
| Operator | Trans Purbalingga |
| Halte | Terminal → Alun-Alun → Simpang Lima → RSUD |
| Jarak | ±3.2 km |

#### Rute K3 — Purbalingga ↔ Bukateja
| Atribut | Nilai |
|---------|-------|
| Kode | K3 |
| Nama Panjang | Purbalingga – Bukateja |
| Warna | #2E7D32 (hijau) |
| Tipe | Bus (GTFS route_type = 3) |
| Operator | Trans Purbalingga |
| Halte | Terminal → Pasar Segamas → GOR → Bukateja |
| Jarak | ±8.5 km |

### 3.3 Skenario Jadwal (Data Dummy)

**Trip K1-WD-01** (Hari Kerja, Pagi):

| Stop | Urutan | Tiba | Berangkat |
|------|--------|------|-----------|
| Terminal Purbalingga | 1 | 06:00:00 | 06:00:00 |
| Patung Knalpot | 2 | 06:05:00 | 06:06:00 |
| Pasar Segamas | 3 | 06:10:00 | 06:12:00 |
| Alun-Alun Purbalingga | 4 | 06:18:00 | 06:18:00 |

**Trip K1-WD-02** (Hari Kerja, Siang):

| Stop | Urutan | Tiba | Berangkat |
|------|--------|------|-----------|
| Terminal Purbalingga | 1 | 12:00:00 | 12:00:00 |
| Patung Knalpot | 2 | 12:05:00 | 12:06:00 |
| Pasar Segamas | 3 | 12:10:00 | 12:12:00 |
| Alun-Alun Purbalingga | 4 | 12:18:00 | 12:18:00 |

### 3.4 Identitas Operator

| Field | Nilai |
|-------|-------|
| Nama | Trans Purbalingga |
| URL | https://purbalinggakab.go.id |
| Timezone | Asia/Jakarta |
| GTFS agency_id | trans-purbalingga |

---

## 4. Kerangka Metodologi Extreme Programming (XP)

### 4.1 Mengapa XP untuk Proyek Ini?

Extreme Programming dipilih karena karakteristik proyek ini sangat sesuai dengan konteks XP:

| Karakteristik Proyek | Alasan Memilih XP |
|----------------------|-------------------|
| Developer tunggal (solo) | XP mendukung iterasi cepat tanpa overhead proses berat |
| Persyaratan berubah saat eksplorasi domain | XP menerima perubahan sebagai bagian dari proses |
| Scope teknis luas (backend + 2 frontend + GIS) | XP memecah kompleksitas menjadi user stories kecil |
| Perlu validasi nyata (GTFS validator, peta real) | XP menekankan acceptance test dan feedback nyata |
| Thesis time-boxed ~6 bulan | Release plan XP memberi struktur iterasi yang jelas |

### 4.2 Praktik XP yang Diterapkan

| Praktik XP | Implementasi dalam GTFS-Web |
|------------|----------------------------|
| **Planning Game** | Release plan dengan 3 release dan 24+ iterasi |
| **Small Releases** | Setiap iterasi (2 minggu) menghasilkan fitur yang dapat didemonstrasikan |
| **System Metaphor** | "Blueprint di Meja Kaca" — lihat Bab 7 |
| **Simple Design** | Tidak ada abstraksi melebihi kebutuhan user story saat ini |
| **Test-First Development** | Acceptance criteria ditulis sebelum implementasi |
| **Refactoring** | Konsolidasi handler dan komponen setelah setiap iterasi |
| **Pair Programming** | Digantikan dengan code review mandiri + AI pair programming |
| **Collective Ownership** | Semua file dapat dimodifikasi tanpa "lock" pemilik |
| **Continuous Integration** | `go build ./...` dan `npm run build` wajib sebelum commit |
| **40-Hour Week** | Beban kerja disesuaikan dengan load factor 0.8 (solo dev) |
| **On-Site Customer** | Digantikan dengan feedback dari pembimbing dan dokumen domain |
| **Coding Standards** | Lihat Bab 11 |

### 4.3 Nilai Inti XP dalam Konteks Proyek

1. **Communication (Komunikasi)**: Semua persyaratan ditulis sebagai user story yang dapat dibaca non-teknis. Dokumentasi hidup diperbarui setiap sesi kerja.
2. **Simplicity (Kesederhanaan)**: Tidak ada fitur yang dibangun tanpa user story. Tidak ada abstraksi prematur.
3. **Feedback (Umpan Balik)**: GTFS validator memberikan feedback objektif. Acceptance tests memberikan gate biner (lulus/gagal).
4. **Courage (Keberanian)**: Berani refactor handler besar, mengganti struktur komponen saat desain awal terbukti salah.
5. **Respect (Rasa Hormat)**: Standar kode dipatuhi konsisten; dokumentasi dijaga agar kolaborator (pembimbing, penguji) dapat memahami sistem.

---

## 5. Planning Game — Release Plan

### 5.1 Definisi Story Point

| Poin | Durasi | Contoh |
|------|--------|--------|
| 1 | ~½ hari | CRUD sederhana satu entitas |
| 2 | ~1 hari | Fitur dengan interaksi peta atau logika menengah |
| 3 | ~2 hari | Fitur kompleks: GIS, export, real-time, animasi |

### 5.2 Kapasitas Per Iterasi

- **Durasi iterasi**: 2 minggu
- **Kapasitas kasar**: 40 poin per iterasi (solo developer, load factor 0.8)
- **Total story points**: ~52 poin (27 user stories)

### 5.3 Release Plan

#### Release 1 — Foundation & Core CRUD
**Tema**: Infrastruktur dan manajemen data dasar  
**Iterasi**: 1–8 (Agustus–September 2025)  
**Target**: Sistem dapat mengelola agencies, routes, stops, dan trips via CMS

| Story | Poin | Status |
|-------|------|--------|
| US-01 Create Agency | 1 | Done |
| US-02 Edit Agency | 1 | Done |
| US-03 Delete Agency | 1 | Done |
| US-04 Add Stop via Map | 2 | Done |
| US-05 Edit Stop | 1 | Done |
| US-08 Create Route | 1 | Done |
| US-12 Delete Route Cascade | 1 | Done |
| US-13 Create Trip | 1 | Done |
| US-14 Add Stops to Trip | 2 | Done |
| US-15 Set Stop Times | 2 | Done |
| US-25 Activity Log | 2 | Done |
| US-26 Settings | 1 | Done |
| US-27 High-Density CMS | 3 | Done |
| **Total R1** | **19** | |

#### Release 2 — GIS & Advanced Scheduling
**Tema**: Desain rute GIS dan penjadwalan lanjut  
**Iterasi**: 9–18 (Oktober–Desember 2025)  
**Target**: Operator dapat menggambar jalur rute di peta, road-snapping, dan kaskade jadwal

| Story | Poin | Status |
|-------|------|--------|
| US-09 Draw Route Path | 3 | Done |
| US-10 Road-Snapping | 3 | Done |
| US-11 Drag Shape Points | 2 | Done |
| US-06 View Stop Timetable | 2 | Done |
| US-07 Assign Stop to Routes | 2 | Done |
| US-16 Cascading Schedule | 3 | Done |
| US-17 Download GTFS Bundle | 3 | Done |
| US-18 GTFS Validation | 2 | Done |
| **Total R2** | **20** | |

#### Release 3 — Realtime & Public Viewer
**Tema**: Feed real-time dan antarmuka publik  
**Iterasi**: 19–24+ (Januari–Maret 2026)  
**Target**: Penumpang dapat melihat peta publik dan posisi armada real-time

| Story | Poin | Status |
|-------|------|--------|
| US-19 Vehicle Positions Feed | 3 | Done |
| US-20 Smooth Vehicle Animation | 2 | Done |
| US-21 View Routes on Map | 2 | Done |
| US-22 Focus Single Route | 2 | Done |
| US-23 Search Stops/Routes | 2 | Done |
| US-24 Toggle Dark Mode | 1 | Done, lalu dihapus (2026-11-03) |
| **Total R3** | **12** | |

**Total Keseluruhan: 51 Poin — 27 User Stories**

---

## 6. Iteration Plans (Rencana Iterasi)

### Iterasi 1–4: Core Infrastructure (Agustus 2025)

**Tema**: Setup infrastruktur, database schema, dan CRUD dasar

**Tujuan Iterasi 1**:
- Setup Docker Compose (PostgreSQL + Go backend)
- Implementasi GORM models: Agency, Route, Stop, Trip, TripStop, ShapePoint
- CRUD endpoint `/api/agencies`, `/api/routes`, `/api/stops`
- CMS Vite project setup + Tailwind CSS v4
- Komponen sidebar dasar

**Deliverable**: Backend API berjalan, frontend memanggil `/api/agencies` berhasil.

---

**Tujuan Iterasi 2–3**:
- Implementasi routes CRUD UI di CMS
- Implementasi stops CRUD + interaksi peta (click-to-place)
- React-Leaflet map integration
- WorkspaceContext global state

**Deliverable**: Operator dapat membuat rute dan menambahkan halte via klik peta.

---

**Tujuan Iterasi 4**:
- Activity log backend + frontend widget
- Settings endpoint + UI
- High-density layout standardization (zinc palette, 11px base font, 320px sidebar)

**Deliverable**: Layout CMS konsisten, audit trail berjalan.

---

### Iterasi 5–10: GIS & Route Studio (September–Oktober 2025)

**Tema**: Pengembangan fitur GIS dan Route Studio

**Tujuan Iterasi 5–6**:
- Shape drawing: klik peta → ShapePoint disimpan
- Polyline rendering dalam warna rute
- Simpan/muat shape dari database

**Deliverable**: Operator dapat menggambar jalur rute di peta.

---

**Tujuan Iterasi 7–8**:
- Integrasi OSRM API untuk road-snapping
- Toggle auto-snap vs. manual drawing
- Drag-to-move shape points

**Deliverable**: Jalur rute mengikuti geometri jalan nyata.

---

**Tujuan Iterasi 9–10**:
- Trip creation UI + stop assignment
- Set arrival/departure times per stop
- Cascading schedule recalculation (flow-based timing engine)

**Deliverable**: Scheduler dapat membuat jadwal dengan kalkulas otomatis.

---

### Iterasi 11–16: GTFS Export & Validation (November–Desember 2025)

**Tema**: Ekspor dan validasi data GTFS

**Tujuan Iterasi 11–12**:
- GTFS ZIP export engine (Go `archive/zip`)
- Generate: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`
- HTTP endpoint `GET /api/export/gtfs`
- Export button di CMS Dashboard

**Deliverable**: Bundle ZIP GTFS dapat diunduh dari dashboard.

---

**Tujuan Iterasi 13–14**:
- Integrasi GTFS validator (MobilityData official validator)
- Script `npm run validate:gtfs`
- Perbaikan format data agar lolos validasi

**Deliverable**: Export GTFS lulus validator dengan zero critical error.

---

**Tujuan Iterasi 15–16**:
- Stop timetable view
- Stop-to-route assignment
- Bulk shape operations (snap-to-stops)

**Deliverable**: Fitur manajemen stop lengkap.

---

### Iterasi 17–22: GTFS Realtime & Web Viewer (Januari–Februari 2026)

**Tema**: Feed real-time dan antarmuka publik

**Tujuan Iterasi 17–18**:
- Simulation engine: interpolasi posisi kendaraan di sepanjang shape
- GTFS Realtime protobuf encoder
- Endpoint `GET /api/realtime/vehicles`

**Deliverable**: Backend menghasilkan feed protobuf valid dengan posisi kendaraan simulasi.

---

**Tujuan Iterasi 19–20**:
- Web Viewer project (React 18 + Mantine)
- Load routes, stops, shapes dari API
- Render polylines + stop markers

**Deliverable**: Peta publik memuat seluruh jaringan rute.

---

**Tujuan Iterasi 21–22**:
- Poll GTFS Realtime feed tiap 5 detik
- Lerp (linear interpolation) animasi posisi kendaraan
- Rotasi ikon sesuai bearing
- Focus/filter rute, search, dark mode (dark mode kemudian dihapus pada 2026-11-03)

**Deliverable**: Penumpang dapat melihat armada bergerak di peta publik.

---

### Iterasi 23–24: Polish & Thesis Preparation (Maret–Mei 2026)

**Tema**: Penyempurnaan, seed data, dan persiapan sidang

**Tujuan**:
- Seed data Purbalingga realistis
- Screenshot + dokumentasi fitur
- Production build (`npm run build:cms:porto`, `npm run build:web:porto`)
- Finalisasi semua dokumen `docs/`
- Animasi kendaraan smooth + bearing rotation (fitur terbaru)
- Icon enhancement di dashboard

**Deliverable**: Sistem siap demo untuk sidang tugas akhir.

---

## 7. System Metaphor (Metafora Sistem)

### Metafora: "Blueprint di Meja Kaca"

Seluruh arsitektur dan interaksi GTFS-Web dapat dipahami melalui satu metafora tunggal:

---

**Meja Kaca (The Glass Table) = Peta Interaktif**

Peta adalah realitas fisik (Layer 0). Ia selalu hadir, memberikan konteks geografis dan batasan nyata dari wilayah Kabupaten Purbalingga. Seperti meja kaca, semua yang diletakkan di atasnya dapat dilihat tembus.

---

**Lembar Blueprint (Blueprint Sheets) = Rute dan Halte**

Rute digambar sebagai garis blueprint pada lembar transparan. Beberapa lembar (rute berbeda) dapat ditumpuk untuk melihat persimpangan, atau satu lembar (Route Studio) difokuskan untuk pengeditan detail.

---

**Alat Presisi (Draggable Hubs) = Sidebar CMS**

Alih-alih workspace yang penuh sesak, sistem menggunakan **Floating Draggable Hubs** — sidebar yang dapat ditarik ke area fokus di meja kaca. Saat selesai, alat ini diminimalkan agar blueprint tetap jelas terlihat.

---

**Pendulum (The Timing Pendulum) = Flow Designer Penjadwalan**

Penjadwalan divisualisasikan sebagai **Newton's Cradle** (pendulum berantai). Saat bola pertama disentuh (mengubah waktu berangkat), pulsa mengalir melalui seluruh rangkaian, menggerakkan setiap bola (waktu halte berikutnya) secara sinkron. Jarak antar bola merepresentasikan "Travel Duration" (ketegangan/kelonggaran dalam sistem).

---

**Prinsip Arsitektur dari Metafora**

| Konsep Metafora | Implementasi Teknis |
|-----------------|---------------------|
| Meja kaca (Layer 0) | `<MapContainer>` Leaflet — z-index 0 |
| Lembar blueprint | `<Polyline>` dan `<Marker>` Leaflet |
| Alat presisi | Sidebar React — `position: absolute`, z-index tinggi |
| Pendulum waktu | Cascading schedule recalculation di `Trips.tsx` |
| Tembus pandang | Zinc monochromatic palette + low-opacity overlays |

---

## 8. User Stories (Kartu Cerita Pengguna)

Stories diukur dalam XP story points: **1 = ½ hari, 2 = 1 hari, 3 = 2 hari**.

---

### Epic 1: Agency Management

#### US-01 — Membuat Operator Angkutan
**Sebagai** Manajer Data,  
**Saya ingin** menambahkan operator angkutan baru dengan nama, URL, dan timezone,  
**Sehingga** saya dapat mengasosiasikan rute dan armada di bawah organisasi bernama.  
**Story Points**: 1 | **Status**: Done

**Catatan Domain**: Untuk Purbalingga, operator utama adalah "Trans Purbalingga" (operator daerah) dengan URL https://purbalinggakab.go.id dan timezone Asia/Jakarta.

---

#### US-02 — Mengedit Operator Angkutan
**Sebagai** Manajer Data,  
**Saya ingin** memperbarui detail operator angkutan,  
**Sehingga** ekspor GTFS selalu mencerminkan informasi organisasi terbaru.  
**Story Points**: 1 | **Status**: Done

---

#### US-03 — Menghapus Operator Angkutan
**Sebagai** Manajer Data,  
**Saya ingin** menghapus operator beserta seluruh data terkaitnya,  
**Sehingga** operator yang sudah tidak aktif tidak mencemari sistem.  
**Story Points**: 1 | **Status**: Done  
**Catatan**: Cascade ke routes → trips → trip-stops.

---

### Epic 2: Stop Management

#### US-04 — Menambahkan Halte via Klik Peta
**Sebagai** Perencana Transit,  
**Saya ingin** mengklik lokasi di peta untuk membuat halte baru,  
**Sehingga** penempatan halte secara geografis akurat tanpa input koordinat manual.  
**Story Points**: 2 | **Status**: Done

**Catatan Domain**: Halte-halte utama Purbalingga seperti Terminal Purbalingga (-7.3966°, 109.3585°), Alun-Alun (-7.3881°, 109.3633°), dan Pasar Segamas ditempatkan via klik peta.

---

#### US-05 — Mengedit Detail Halte
**Sebagai** Perencana Transit,  
**Saya ingin** memperbarui nama atau posisi halte,  
**Sehingga** saya dapat memperbaiki kesalahan setelah input data awal.  
**Story Points**: 1 | **Status**: Done

---

#### US-06 — Melihat Timetable Halte
**Sebagai** Perencana Transit,  
**Saya ingin** melihat semua waktu kedatangan dan keberangkatan terjadwal di suatu halte,  
**Sehingga** saya dapat mengidentifikasi kesenjangan layanan atau kepadatan di lokasi tertentu.  
**Story Points**: 2 | **Status**: Done

---

#### US-07 — Mengasosiasikan Halte dengan Rute
**Sebagai** Perencana Transit,  
**Saya ingin** mengasosiasikan halte dengan satu atau lebih rute,  
**Sehingga** penumpang tahu bus mana yang melayani lokasi tersebut.  
**Story Points**: 2 | **Status**: Done

---

### Epic 3: Route Design (GIS)

#### US-08 — Membuat Rute dengan Warna
**Sebagai** Perencana Transit,  
**Saya ingin** membuat rute baru dan memberinya warna tampilan dan nama pendek,  
**Sehingga** rute mudah dibedakan secara visual di peta dan dalam ekspor GTFS.  
**Story Points**: 1 | **Status**: Done

**Catatan Domain**: Rute K1 (biru #0055AA), K2 (merah #E53935), K3 (hijau #2E7D32).

---

#### US-09 — Menggambar Jalur Rute di Peta
**Sebagai** Perencana Transit,  
**Saya ingin** mengklik titik-titik di peta untuk menelusuri jalur fisik suatu rute,  
**Sehingga** `shapes.txt` yang diekspor secara akurat merepresentasikan koridor bus.  
**Story Points**: 3 | **Status**: Done

---

#### US-10 — Road-Snapping (Konstruksi Jalur Mengikuti Jalan)
**Sebagai** Desainer Rute,  
**Saya ingin** titik-titik yang saya klik secara otomatis mengikuti geometri jalan (via OSRM),  
**Sehingga** jalur rute tidak memotong bangunan atau area off-road.  
**Story Points**: 3 | **Status**: Done

---

#### US-11 — Drag Shape Points
**Sebagai** Perencana Transit,  
**Saya ingin** menyeret titik shape individual untuk menyetel jalur rute,  
**Sehingga** saya dapat memperbaiki jalur yang di-snap otomatis tanpa menggambar ulang dari awal.  
**Story Points**: 2 | **Status**: Done

---

#### US-12 — Menghapus Rute dengan Cascade
**Sebagai** Manajer Data,  
**Saya ingin** menghapus rute beserta semua perjalanan dan shape terkait secara otomatis,  
**Sehingga** tidak ada data orphan yang tersisa di database.  
**Story Points**: 1 | **Status**: Done

---

### Epic 4: Trip & Schedule Management

#### US-13 — Membuat Perjalanan (Trip)
**Sebagai** Penjadwal Transit,  
**Saya ingin** membuat perjalanan baru untuk rute dengan headsign dan service ID,  
**Sehingga** saya dapat mendefinisikan layanan individual (misal: pagi, siang, sore).  
**Story Points**: 1 | **Status**: Done

**Catatan Domain**: Trip K1-WD-01 (hari kerja pagi), K1-WD-02 (hari kerja siang), K1-WE-01 (akhir pekan).

---

#### US-14 — Menambahkan Halte ke Perjalanan secara Berurutan
**Sebagai** Penjadwal Transit,  
**Saya ingin** menambahkan halte ke perjalanan dalam urutan yang ditentukan,  
**Sehingga** ekspor `stop_times.txt` mencerminkan urutan naik yang benar.  
**Story Points**: 2 | **Status**: Done

---

#### US-15 — Menetapkan Waktu Kedatangan dan Keberangkatan
**Sebagai** Penjadwal Transit,  
**Saya ingin** menetapkan waktu kedatangan dan keberangkatan untuk setiap halte dalam perjalanan,  
**Sehingga** penumpang dapat mengandalkan informasi timetable yang akurat.  
**Story Points**: 2 | **Status**: Done

---

#### US-16 — Kalkulasi Jadwal Kaskade
**Sebagai** Penjadwal Transit,  
**Saya ingin** mengubah waktu berangkat sebuah perjalanan dan semua waktu halte berikutnya diperbarui otomatis,  
**Sehingga** saya tidak perlu menghitung ulang setiap halte saat menjadwal ulang.  
**Story Points**: 3 | **Status**: Done

---

### Epic 5: GTFS Export

#### US-17 — Mengunduh Bundle GTFS
**Sebagai** Manajer Data,  
**Saya ingin** mengklik satu tombol untuk mengunduh file ZIP sesuai GTFS,  
**Sehingga** saya dapat mengirimkan data kami ke Google Maps, Apple Maps, atau platform GTFS lainnya.  
**Story Points**: 3 | **Status**: Done

---

#### US-18 — Validasi GTFS
**Sebagai** Manajer Data,  
**Saya ingin** memvalidasi bahwa bundle GTFS yang diekspor tidak memiliki error kritis,  
**Sehingga** saya yakin platform pihak ketiga akan menerima data tersebut.  
**Story Points**: 2 | **Status**: Done

---

### Epic 6: GTFS Realtime Feed

#### US-19 — Menyajikan Feed Posisi Kendaraan
**Sebagai** Administrator Sistem,  
**Saya ingin** backend menyajikan endpoint posisi kendaraan GTFS Realtime,  
**Sehingga** konsumen GTFS-RT mana pun dapat menerima posisi bus live dari sistem kami.  
**Story Points**: 3 | **Status**: Done

---

#### US-20 — Animasi Kendaraan Smooth
**Sebagai** Penumpang,  
**Saya ingin** ikon bus di peta publik bergerak dengan mulus dan rotasi bearing yang benar,  
**Sehingga** tampilan real-time terasa akurat dan profesional.  
**Story Points**: 2 | **Status**: Done

---

### Epic 7: Public Web Viewer

#### US-21 — Melihat Semua Rute di Peta
**Sebagai** Penumpang,  
**Saya ingin** melihat semua rute bus aktif digambar di peta layar penuh,  
**Sehingga** saya dapat memahami cakupan jaringan sekilas.  
**Story Points**: 2 | **Status**: Done

---

#### US-22 — Fokus pada Satu Rute
**Sebagai** Penumpang,  
**Saya ingin** memilih satu rute untuk menyorotinya dan memudarkan yang lain,  
**Sehingga** saya dapat mengikuti jalur tertentu tanpa gangguan visual.  
**Story Points**: 2 | **Status**: Done

---

#### US-23 — Pencarian Halte dan Rute
**Sebagai** Penumpang,  
**Saya ingin** mencari berdasarkan nama halte atau nama rute,  
**Sehingga** saya dapat dengan cepat menavigasi ke halte atau rute saya tanpa menggulir peta.  
**Story Points**: 2 | **Status**: Done

---

#### US-24 — Toggle Dark Mode
**Sebagai** Penumpang,  
**Saya ingin** beralih antara tema peta terang dan gelap,  
**Sehingga** peta nyaman dibaca di malam hari.  
**Story Points**: 1 | **Status**: Dihapus (2026-11-03) — dark mode dihapus dari Web Viewer dan CMS; keduanya selalu memakai tema terang.

---

### Epic 8: System & UX

#### US-25 — Audit Log Aktivitas
**Sebagai** Administrator,  
**Saya ingin** melihat daftar kronologis semua perubahan data,  
**Sehingga** saya dapat melacak siapa mengubah apa dan kapan.  
**Story Points**: 2 | **Status**: Done

---

#### US-26 — Pengaturan Aplikasi
**Sebagai** Administrator,  
**Saya ingin** mengonfigurasi penyedia tile peta dan delay autosave dari halaman settings,  
**Sehingga** saya dapat menyesuaikan platform dengan lingkungan deployment berbeda.  
**Story Points**: 1 | **Status**: Done

---

#### US-27 — Workspace CMS High-Density
**Sebagai** Pengguna Mahir,  
**Saya ingin** CMS menggunakan layout kompak dan monokromatik dengan tipografi kecil,  
**Sehingga** saya dapat bekerja dengan dataset besar tanpa scrolling berlebihan.  
**Story Points**: 3 | **Status**: Done

---

## 9. Acceptance Criteria (Kriteria Penerimaan)

Setiap kriteria ditulis dalam format **Given/When/Then** dan merupakan gate biner (lulus atau gagal).

---

### AC-01 — Membuat Operator Angkutan (US-01)

**Given** halaman CMS Agencies terbuka  
**When** pengguna mengisi nama ("Trans Purbalingga"), URL (https://purbalinggakab.go.id), timezone (Asia/Jakarta) dan submit  
**Then**:
- Operator muncul di daftar agencies segera tanpa reload halaman.
- `POST /api/agencies` mengembalikan HTTP 200 dengan entitas yang dibuat.
- Entri tersimpan di database setelah refresh halaman.

---

### AC-02 — Mengedit Operator Angkutan (US-02)

**Given** operator angkutan yang ada ditampilkan  
**When** pengguna mengubah nama dan menyimpan  
**Then**:
- Nama yang diperbarui ditampilkan di daftar tanpa reload halaman penuh.
- `PUT /api/agencies/:id` mengembalikan HTTP 200.
- Perubahan muncul di activity log.

---

### AC-03 — Menghapus Operator dengan Cascade (US-03)

**Given** operator dengan minimal satu rute dan trip ada  
**When** pengguna menghapus operator  
**Then**:
- Operator, semua rutenya, trip, dan trip-stops dihapus dari database.
- `DELETE /api/agencies/:id` mengembalikan HTTP 200.
- Tidak ada record rute atau trip orphan yang tersisa.

---

### AC-04 — Menambahkan Halte via Klik Peta (US-04)

**Given** halaman CMS Stops terbuka dan mode "Add Stop" aktif  
**When** pengguna mengklik lokasi Terminal Purbalingga di peta (sekitar -7.3966, 109.3585)  
**Then**:
- Marker halte baru muncul di koordinat yang diklik.
- Form halte terisi dengan latitude dan longitude.
- Halte disimpan setelah pengguna mengonfirmasi nama "Terminal Purbalingga".

---

### AC-05 — Mengedit Halte (US-05)

**Given** halte yang ada dipilih  
**When** pengguna mengubah nama halte atau menyeret marker ke posisi baru  
**Then**:
- Daftar dan peta mencerminkan pembaruan segera.
- `PUT /api/stops/:id` mengembalikan HTTP 200.

---

### AC-06 — Melihat Timetable Halte (US-06)

**Given** halte "Pasar Segamas" yang termasuk dalam minimal satu trip  
**When** pengguna membuka detail halte dan melihat waktu terjadwal  
**Then**:
- Semua waktu kedatangan dan keberangkatan untuk halte tersebut terdaftar, dikelompokkan berdasarkan rute dan trip.
- `GET /api/stops/:id/times` mengembalikan data yang benar.

---

### AC-07 — Mengasosiasikan Halte dengan Rute (US-07)

**Given** halte "Alun-Alun Purbalingga" dan minimal satu rute ada  
**When** pengguna mengasosiasikan halte dengan rute K1  
**Then**:
- Rute K1 muncul di daftar rute halte tersebut.
- `PUT /api/stops/:id/routes` mengembalikan HTTP 200.

---

### AC-08 — Membuat Rute (US-08)

**Given** minimal satu operator ada  
**When** pengguna membuat rute dengan short name "K1", long name "Terminal - Alun-Alun", dan hex color #0055AA  
**Then**:
- Rute muncul di daftar rute dengan badge warna biru yang benar.
- `POST /api/routes` mengembalikan HTTP 200.

---

### AC-09 — Menggambar Jalur Rute (US-09)

**Given** rute K1 dipilih di CMS Route Studio  
**When** pengguna mengklik tiga atau lebih titik pada peta (Terminal → Patung Knalpot → Pasar Segamas → Alun-Alun)  
**Then**:
- Marker shape muncul di setiap titik yang diklik.
- Polyline menghubungkan titik-titik dalam warna tampilan rute (#0055AA).
- Data shape tersimpan via `POST /api/shapes`.

---

### AC-10 — Road-Snapping (US-10)

**Given** "Auto-snap to roads" diaktifkan di Route Studio  
**When** pengguna mengklik dua titik di jalan yang berbeda (misal: Terminal → Jl. Ahmad Yani → Alun-Alun)  
**Then**:
- Polyline mengikuti jaringan jalan di antara dua titik.
- Jalur tidak memotong bangunan atau area pejalan kaki saja.

---

### AC-11 — Drag Shape Points (US-11)

**Given** rute memiliki shape points yang ada  
**When** pengguna menyeret shape point ke lokasi baru  
**Then**:
- Polyline diperbarui secara real-time.
- Koordinat yang diperbarui disimpan ke backend.

---

### AC-12 — Menghapus Rute dengan Cascade (US-12)

**Given** rute K1 dengan trip, trip-stops, dan shapes ada  
**When** pengguna menghapus rute K1  
**Then**:
- Rute dan semua entitas terkait dihapus.
- `DELETE /api/routes/:id` mengembalikan HTTP 200.
- Tidak ada shape_points orphan yang tersisa di database.

---

### AC-13 — Membuat Trip (US-13)

**Given** rute K1 ada  
**When** pengguna membuat trip dengan headsign "Menuju Alun-Alun" dan service ID "WD" (hari kerja)  
**Then**:
- Trip muncul di daftar trip yang terkait dengan rute K1.
- `POST /api/trips` mengembalikan HTTP 200.

---

### AC-14 — Menambahkan Halte ke Trip (US-14)

**Given** trip K1-WD-01 dan setidaknya dua halte ada  
**When** pengguna menambahkan halte ke trip secara berurutan (Terminal → Patung Knalpot → Pasar Segamas → Alun-Alun)  
**Then**:
- Halte terdaftar dalam urutan yang benar di detail trip.
- `POST /api/trips/:id/stops` mengembalikan HTTP 200.
- Setiap halte memiliki nomor sequence yang unik (1, 2, 3, 4).

---

### AC-15 — Menetapkan Waktu Halte (US-15)

**Given** trip K1-WD-01 memiliki halte yang ditetapkan  
**When** pengguna menetapkan waktu kedatangan dan keberangkatan untuk setiap halte (Terminal 06:00, Patung Knalpot 06:05, dst.)  
**Then**:
- Waktu disimpan dan muncul dengan benar di daftar stop trip.
- Waktu diekspor dengan benar di `stop_times.txt`.

---

### AC-16 — Kalkulasi Jadwal Kaskade (US-16)

**Given** trip K1-WD-01 dengan 4 halte memiliki semua waktu yang ditetapkan (Terminal 06:00, Knalpot 06:05, Segamas 06:10, Alun-Alun 06:18)  
**When** pengguna mengubah waktu kedatangan Halte #1 dari 06:00 menjadi 06:15  
**Then**:
- Semua waktu halte berikutnya (Halte #2 hingga #4) diperbarui secara otomatis berdasarkan travel duration yang ada.
- Tidak diperlukan re-entry manual (Knalpot 06:20, Segamas 06:25, Alun-Alun 06:33).

**When** pengguna mengubah travel duration antara Halte #2 dan #3  
**Then**:
- Waktu Halte #3 dan #4 diperbarui; Halte #1 dan #2 tidak berubah.

---

### AC-17 — Mengunduh Bundle GTFS (US-17)

**Given** sistem memiliki minimal satu operator, rute K1, trip K1-WD-01, halte (Terminal, Knalpot, Segamas, Alun-Alun), dan shape  
**When** pengguna mengklik "Export GTFS Bundle" di Dashboard  
**Then**:
- File ZIP terunduh segera.
- ZIP berisi tepat: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`.
- Setiap file memiliki baris header GTFS yang benar.
- Data dalam setiap file sesuai dengan record database.

---

### AC-18 — Validasi GTFS (US-18)

**Given** bundle GTFS telah diekspor  
**When** bundle dijalankan melalui validator GTFS resmi (`npm run validate:gtfs`)  
**Then**:
- Zero pelanggaran kritis (level ERROR) dilaporkan.

---

### AC-19 — Feed Posisi Kendaraan (US-19)

**Given** backend berjalan dengan trip dan shape yang telah di-seed  
**When** klien meminta `GET /api/realtime/vehicles`  
**Then**:
- Respons adalah FeedMessage GTFS Realtime yang valid dalam format protobuf biner.
- Setiap entitas kendaraan memiliki: `id`, `vehicle.position.latitude`, `vehicle.position.longitude`, `vehicle.position.bearing`, `vehicle.trip.trip_id`.
- Posisi diperbarui pada siklus simulasi 60 detik.

---

### AC-20 — Animasi Kendaraan Smooth (US-20)

**Given** Web Viewer terbuka dan posisi kendaraan tersedia (bus K1 di jalur Terminal → Alun-Alun)  
**When** feed posisi kendaraan di-poll setiap 5 detik  
**Then**:
- Ikon kendaraan bergerak mulus di peta (interpolasi CSS/JS, tidak teleporting).
- Ikon berotasi untuk mencerminkan bearing saat ini.

---

### AC-21 — Melihat Semua Rute di Peta (US-21)

**Given** Web Viewer dibuka di browser  
**When** peta selesai dimuat  
**Then**:
- Semua rute aktif (K1 biru, K2 merah, K3 hijau) dirender sebagai polyline berwarna.
- Semua halte dirender sebagai marker.
- Peta menyesuaikan batas semua rute yang terlihat (wilayah Purbalingga).

---

### AC-22 — Fokus pada Satu Rute (US-22)

**Given** beberapa rute ditampilkan  
**When** pengguna memilih rute K1 dari daftar  
**Then**:
- Polyline K1 disorot (opacity penuh).
- Semua polyline rute lainnya disamarkan (opacity berkurang).
- Peta zoom/pan untuk menyesuaikan rute K1.

---

### AC-23 — Pencarian Halte dan Rute (US-23)

**Given** bilah pencarian terlihat di Web Viewer  
**When** pengguna mengetik "Terminal"  
**Then**:
- Hasil yang cocok muncul dalam 300 ms.
- Memilih "Terminal Purbalingga" mempan peta ke halte tersebut.

---

### AC-24 — Toggle Dark Mode (US-24) — Dihapus

Dihapus pada 2026-11-03: dark mode tidak lagi ada di Web Viewer maupun CMS; keduanya selalu memakai tema terang. Tidak ada tombol tema, varian peta gelap, maupun setting `dark_mode`.

---

### AC-25 — Activity Audit Log (US-25)

**Given** perubahan data telah dibuat di CMS (misal: membuat rute K1, memperbarui halte Terminal)  
**When** pengguna membuka Dashboard  
**Then**:
- 50 perubahan terakhir terdaftar dalam urutan kronologi terbalik.
- Setiap entri menunjukkan: tipe aksi, nama entitas, dan timestamp.
- `GET /api/activity-logs` mengembalikan data dengan benar.

---

### AC-26 — Pengaturan Aplikasi (US-26)

**Given** halaman Settings terbuka  
**When** pengguna mengubah pengaturan (misal: penyedia peta) dan menyimpan  
**Then**:
- Pengaturan dipertahankan via `PUT /api/settings`.
- Perubahan berlaku tanpa reload halaman penuh.
- Nilai pengaturan dikembalikan dengan benar oleh `GET /api/settings`.

---

### AC-27 — Workspace CMS High-Density (US-27)

**Given** CMS terbuka pada viewport 1280×768  
**When** halaman CMS mana pun ditampilkan  
**Then**:
- Ukuran font dasar adalah 11px atau kelas Tailwind text-xs/text-sm.
- Sidebar tetap di 320px; tidak ada scrollbar horizontal.
- Peta menempati sisa ruang horizontal.
- Palet warna berbasis zinc (monokromatik).

---

## 10. CRC Cards (Class-Responsibility-Collaborator)

CRC Cards mendokumentasikan tanggung jawab setiap komponen sistem dan siapa saja yang berkolaborasi dengannya.

---

### CRC-01: RouteStudio (Frontend CMS)

**Kelas**: RouteStudio  
**Lapisan**: Frontend CMS

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Mengorkestrasikan pengeditan rute transit dan geometri terkait | UnifiedMap |
| Mengelola logika timing "Flow Designer" (kaskade jadwal) | WorkspaceContext |
| Menyinkronkan state lokal dengan Backend API | API (api.ts) |
| Merender daftar shape points dan kontrol editing | RouteSign |

---

### CRC-02: UnifiedMap (Frontend CMS)

**Kelas**: UnifiedMap  
**Lapisan**: Frontend CMS

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Merender data geospasial (Marker, Polyline) di peta Leaflet | WorkspaceContext |
| Menangkap dan menyebarkan interaksi pengguna (klik, drag, context menu) | Leaflet.js |
| Memberikan umpan balik visual untuk pengeditan aktif (preview halo, shape aktif) | React-Leaflet |
| Mengelola layer tile dan kontrol zoom | — |

---

### CRC-03: WorkspaceContext (Frontend CMS)

**Kelas**: WorkspaceContext  
**Lapisan**: Frontend CMS (Global State)

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Mempertahankan state global untuk workspace aktif (Settings, Selections, Quick Modes) | Semua komponen sidebar |
| Menyediakan callback handler yang stabil untuk interaksi lintas komponen | UnifiedMap |
| Sentralisasi polling untuk pengaturan sistem global | API (api.ts) |
| Mencegah re-render yang tidak perlu dengan memoization | React.memo, useMemo |

---

### CRC-04: GTFSExportEngine (Backend)

**Kelas**: GTFSExportEngine  
**Lapisan**: Backend Go

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Mengquery database relasional untuk semua model yang diperlukan GTFS | GORM |
| Mentransformasi model GORM internal ke string CSV berformat GTFS standar | database/sql |
| Mengompres hasil ke bundle ZIP dan menyajikan sebagai stream | archive/zip |
| Menghasilkan `calendar.txt` dari nilai `service_id` trip | Gin Gonic |

---

### CRC-05: SimulationEngine (Backend)

**Kelas**: SimulationEngine  
**Lapisan**: Backend Go (Realtime)

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Membaca semua trip aktif dengan shape_id | GORM / database |
| Menginterpolasi posisi kendaraan di sepanjang shape berdasarkan waktu | ShapePoint model |
| Menghitung bearing (sudut arah) antar titik berurutan | math package |
| Memperbarui in-memory vehicle state map setiap 60 detik | Goroutine |

---

### CRC-06: RealtimeHandler (Backend)

**Kelas**: RealtimeHandler  
**Lapisan**: Backend Go (API)

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Membaca vehicle state dari SimulationEngine | SimulationEngine |
| Membangun FeedMessage GTFS Realtime (protobuf encoding) | gtfs-realtime-bindings |
| Menyajikan response HTTP Content-Type: application/x-protobuf | Gin Gonic |

---

### CRC-07: MapComponent (Frontend Web)

**Kelas**: MapComponent  
**Lapisan**: Frontend Web Viewer

| Tanggung Jawab | Kolaborator |
|----------------|-------------|
| Memuat dan merender semua rute, halte, dan shape dari API | API (fetch) |
| Mendekode feed protobuf GTFS Realtime | protobufjs |
| Menganimasi ikon kendaraan dengan lerp interpolation | requestAnimationFrame |
| Merotasi ikon kendaraan ke bearing saat ini | CSS transform |

---

## 11. Coding Standards (Standar Kode)

### 11.1 Prinsip Umum

- **Simplicity Above All**: Jika fitur tidak ada dalam User Story, jangan bangun.
- **YAGNI** (You Ain't Gonna Need It): Tidak ada "future-proofing" tanpa story.
- **No Premature Abstraction**: Tiga baris serupa lebih baik dari abstraksi prematur.
- **No Unnecessary Comments**: Hanya komentar "mengapa" yang non-obvious.

### 11.2 Backend (Go)

| Aturan | Detail |
|--------|--------|
| Formatting | `gofmt` wajib sebelum commit |
| ORM | Gunakan GORM models untuk semua interaksi database; hindari raw SQL |
| Routing | Semua route didaftarkan di `backend/main.go` di bawah prefix `/api` |
| Handlers | Handler hidup di file yang sama atau di `backend/handlers/` |
| Database global | Semua operasi GORM menggunakan `db` global dari `backend/db/db.go` |
| Audit trail | Tulis ActivityLog untuk setiap operasi create/update/delete |
| Transaksi | Semua operasi database multi-langkah wajib menggunakan transaction |
| Error responses | JSON dengan field `error` untuk semua respons non-200 |

### 11.3 Frontend CMS (React/TypeScript)

| Aturan | Detail |
|--------|--------|
| Arsitektur | Ikuti Proximal Hub Overlay Pattern (Map = z-0, Tools = absolute) |
| State global | Gunakan WorkspaceContext — jangan buat context provider paralel |
| API calls | Melalui `frontend/cms/src/api.ts` (Axios instance) |
| Peta | Interaksi peta via `UnifiedMap.tsx` dengan callback dari WorkspaceContext |
| Tipografi | Base font 11px (text-xs/text-sm Tailwind) — tidak boleh dinaikkan |
| Palet warna | Zinc-based monochromatic: emerald untuk sukses, rose untuk danger, blue untuk aksi primer |
| Icons | Gunakan raw CSS/SVG via Leaflet `L.divIcon` untuk performa GIS besar |
| Tooltips | Setiap tombol interaktif wajib punya atribut `title` |

### 11.4 Frontend Web Viewer (React/TypeScript)

| Aturan | Detail |
|--------|--------|
| API calls | Melalui `VITE_API_BASE_URL` yang sama dengan CMS |
| Realtime | Decode feed dengan `protobufjs` — tidak boleh menambah library protobuf kedua |
| Animasi | Gunakan interpolasi CSS/JS — tidak boleh menggunakan `setTimeout` polling untuk animation frames |

### 11.5 GIS

| Aturan | Detail |
|--------|--------|
| Koordinat | Selalu simpan sebagai pasangan `[Lat, Lon]` untuk presisi (bukan `[Lon, Lat]`) |
| Rendering | Gunakan `L.divIcon` untuk marker kustom |
| Precision | Koordinat GIS Purbalingga: Lat ~-7.38 hingga -7.41, Lon ~109.35 hingga 109.37 |

---

## 12. Acceptance Tests (Pengujian Penerimaan)

Acceptance tests adalah pengujian biner (lulus/gagal) yang dijalankan terhadap sistem yang berjalan untuk memverifikasi setiap user story terpenuhi.

---

### Test Suite 1: GIS — Route Studio

#### AT-1.1: Click-to-Path
**Prasyarat**: CMS terbuka, rute K1 dipilih di Route Studio  
**Langkah**:
1. Buka Route Studio → tab Path.
2. Klik empat lokasi di peta (Terminal, Patung Knalpot, Pasar Segamas, Alun-Alun).

**Hasil yang Diharapkan**:
- Empat marker biru muncul.
- Polyline biru (#0055AA) menghubungkan keempat titik.
- Data tersimpan ke database setelah save.

**Status**: Pass

---

#### AT-1.2: Road-Snapping
**Prasyarat**: Toggle "Auto-snap to roads" aktif  
**Langkah**:
1. Aktifkan Auto-snap.
2. Klik titik di Jl. Mayjen Sungkono (awal rute).
3. Klik titik di Jl. Ahmad Yani (ujung lain, perpendicular).

**Hasil yang Diharapkan**:
- Polyline mengikuti kurva jalan, bukan garis lurus.
- Jalur tidak melintas bangunan.

**Status**: Pass

---

#### AT-1.3: Drag Shape Point
**Prasyarat**: Rute K1 memiliki shape points yang ada  
**Langkah**:
1. Hover ke salah satu shape point.
2. Drag ke posisi baru di peta.

**Hasil yang Diharapkan**:
- Polyline diperbarui real-time saat dragging.
- Koordinat baru tersimpan ke backend.

**Status**: Pass

---

### Test Suite 2: Scheduling

#### AT-2.1: Cascade Update — Start Time Change
**Prasyarat**: Trip K1-WD-01 dengan 4 halte (Terminal 06:00, Knalpot 06:05, Segamas 06:10, Alun-Alun 06:18)  
**Langkah**:
1. Pilih trip K1-WD-01.
2. Ubah waktu keberangkatan Halte #1 (Terminal) dari 06:00 menjadi 06:15.

**Hasil yang Diharapkan**:
- Knalpot: 06:20 (updated)
- Segamas: 06:25 (updated)
- Alun-Alun: 06:33 (updated)
- Tidak ada input manual yang diperlukan.

**Status**: Pass

---

#### AT-2.2: Cascade Update — Travel Duration Change
**Prasyarat**: Trip K1-WD-01 dengan waktu di atas  
**Langkah**:
1. Ubah travel duration antara Halte #2 (Knalpot) dan #3 (Segamas) dari 4 menit menjadi 7 menit.

**Hasil yang Diharapkan**:
- Halte #1 dan #2 tidak berubah.
- Halte #3 (Segamas) dan #4 (Alun-Alun) diperbarui dengan offset +3 menit.

**Status**: Pass

---

### Test Suite 3: GTFS Export

#### AT-3.1: ZIP Validity
**Prasyarat**: Dataset lengkap tersedia (Trans Purbalingga, K1, K1-WD-01, 4 halte, shape)  
**Langkah**:
1. Buka Dashboard CMS.
2. Klik "Export GTFS Bundle".
3. Ekstrak ZIP yang terunduh.

**Hasil yang Diharapkan**:
- 7 file `.txt` yang diperlukan ada: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`.
- Setiap file memiliki baris header yang benar.
- Data sesuai database.

**Status**: Pass

---

#### AT-3.2: Official GTFS Validation
**Prasyarat**: Bundle GTFS telah diekspor  
**Langkah**:
1. Jalankan `npm run validate:gtfs` di terminal.

**Hasil yang Diharapkan**:
- Zero violation level ERROR.
- WARNING diperbolehkan namun dikurangi seminimal mungkin.

**Status**: Pass

---

### Test Suite 4: GTFS Realtime

#### AT-4.1: Vehicle Positions Endpoint
**Prasyarat**: Backend berjalan, trip dan shapes ter-seed  
**Langkah**:
1. `curl -o vehicles.pb http://localhost:8080/api/realtime/vehicles`
2. Decode protobuf dengan tool atau skrip.

**Hasil yang Diharapkan**:
- Respons HTTP 200 dengan Content-Type: application/x-protobuf.
- FeedMessage valid dengan setidaknya satu FeedEntity.
- Setiap entity memiliki id, position.latitude, position.longitude, position.bearing, trip.trip_id.

**Status**: Pass

---

#### AT-4.2: Smooth Animation
**Prasyarat**: Web Viewer terbuka, bus K1 aktif  
**Langkah**:
1. Amati ikon bus di peta selama 15 detik (tiga polling cycles).

**Hasil yang Diharapkan**:
- Ikon bergerak mulus antar posisi (tidak melompat/teleport).
- Ikon berotasi mengikuti arah pergerakan.
- Tidak ada efek berkedip.

**Status**: Pass

---

### Test Suite 5: UI Regression

#### AT-5.1: High-Density Layout
**Prasyarat**: CMS terbuka  
**Langkah**:
1. Resize browser ke lebar 1280px, tinggi 768px.
2. Navigasi ke semua halaman: Dashboard, Agencies, Routes, Stops, Trips, Settings.

**Hasil yang Diharapkan**:
- Sidebar tetap di 320px di semua halaman.
- Tidak ada scrollbar horizontal.
- Font tetap 11px / text-xs/text-sm.
- Peta mengisi sisa ruang horizontal.

**Status**: Pass

---

#### AT-5.2: Mobile Web Viewer
**Prasyarat**: Web Viewer terbuka  
**Langkah**:
1. Resize browser ke lebar 375px (mobile simulation).

**Hasil yang Diharapkan**:
- Peta tetap fullscreen.
- Panel rute tergulung ke bawah atau dapat disembunyikan.
- Tombol search dan kontrol terlihat dan dapat disentuh.

**Status**: Pass

---

## 13. Arsitektur Teknis Sistem

### 13.1 Stack Teknologi

| Layer | Teknologi | Versi | Justifikasi |
|-------|-----------|-------|-------------|
| Backend | Go + Gin + GORM | 1.24 / latest | Performansi tinggi, typed, deployment mudah sebagai binary |
| Database | PostgreSQL | 15 | ACID-compliant, JSON support, scalable |
| CMS Frontend | React + TypeScript + Vite + Tailwind CSS v4 | 19 / 4 | Ekosistem matang, TypeScript untuk safety, Vite untuk dev speed |
| Web Frontend | React + TypeScript + Vite + Mantine UI | 18 / 7 | Mantine untuk komponen UI yang kaya |
| Peta | React-Leaflet + Leaflet.js | latest | Open-source, customizable, performa GIS baik |
| Kontainerisasi | Docker + Docker Compose | latest | Reproducible environment |
| Realtime Protocol | GTFS Realtime (Protocol Buffers v2) | 2 | Standar industri untuk transit real-time |
| Road-snapping | OSRM (Open Source Routing Machine) | external API | Open-source routing engine berbasis OpenStreetMap |

### 13.2 Arsitektur Sistem (Diagram ASCII)

```
┌─────────────────────────────────────────────────────────────────────┐
│                              KLIEN                                   │
│                                                                      │
│   ┌─────────────────────────┐    ┌───────────────────────────────┐  │
│   │    CMS Dashboard        │    │       Web Viewer              │  │
│   │  React 19 + Tailwind    │    │   React 18 + Mantine UI       │  │
│   │     Port 5173           │    │        Port 3001              │  │
│   └────────────┬────────────┘    └──────────────┬────────────────┘  │
│                │ REST JSON (Axios)               │ REST JSON +       │
│                │                                │ Protobuf (binary) │
└────────────────┼────────────────────────────────┼───────────────────┘
                 │                                │
                 ▼                                ▼
┌───────────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Go 1.24 + Gin)                         │
│                          Port 8080                                     │
│                                                                        │
│  /api/agencies  /api/routes  /api/stops  /api/trips  /api/shapes       │
│  /api/export/gtfs            /api/realtime/vehicles                    │
│  /api/settings               /api/activity-logs                        │
│                                                                        │
│  ┌──────────────────┐      ┌────────────────────────────────────────┐ │
│  │   GORM ORM Layer │      │   Simulation Engine (goroutine)        │ │
│  │  (models/*.go)   │      │   - Interpolates position on shape     │ │
│  └────────┬─────────┘      │   - Calculates bearing                 │ │
│           │                │   - Updates every 60 seconds           │ │
│           │                └──────────────────────────────┬─────────┘ │
└───────────┼───────────────────────────────────────────────┼───────────┘
            │                                               │
            ▼                                               │
 ┌────────────────────────┐                                 │
 │     PostgreSQL 15      │◄────────────────────────────────┘
 │                        │  (reads shape_points for simulation)
 │  agencies   routes     │
 │  stops      trips      │
 │  trip_stops shape_pts  │
 │  settings   logs       │
 └────────────────────────┘
```

### 13.3 Port dan Environment

| Service | Port | URL |
|---------|------|-----|
| Backend API | 8080 | http://localhost:8080/api |
| CMS Dashboard | 5173 | http://localhost:5173 |
| Web Viewer | 3001 | http://localhost:3001 |
| PostgreSQL (local) | 5432 | — |
| PostgreSQL (Docker) | 5433 | — |

### 13.4 Environment Variables

| Variable | Wajib | Default | Deskripsi |
|----------|-------|---------|-----------|
| `DB_HOST` | Ya | — | Hostname PostgreSQL |
| `DB_USER` | Ya | — | Username database |
| `DB_PASSWORD` | Ya | — | Password database |
| `DB_NAME` | Ya | — | Nama database |
| `DB_PORT` | Tidak | 5432 | Port database |
| `VITE_API_BASE_URL` | Tidak | http://localhost:8080/api | Base URL API untuk CMS/Web |
| `VITE_DEMO_MODE` | Tidak | false | Aktifkan mock API tanpa backend |

---

## 14. Entity Relationship Diagram (ERD)

### 14.1 Diagram Mermaid

```mermaid
erDiagram
    Agency {
        string id PK
        string name
        string url
        string timezone
    }

    Route {
        string id PK
        string agency_id FK
        string short_name
        string long_name
        string color
        string text_color
        int    route_type
    }

    Stop {
        string  id PK
        string  name
        float64 lat
        float64 lon
    }

    Trip {
        string id PK
        string route_id FK
        string service_id
        int    direction_id
        string headsign
        string shape_id
    }

    TripStop {
        uint    id PK
        string  trip_id FK
        string  stop_id FK
        int     sequence
        string  arrival_time
        string  departure_time
    }

    ShapePoint {
        uint    id PK
        string  shape_id
        float64 lat
        float64 lon
        int     sequence
    }

    ActivityLog {
        uint   id PK
        string timestamp
        string action
        string details
    }

    Setting {
        string key PK
        string value
    }

    Agency ||--o{ Route       : "mengoperasikan"
    Route  ||--o{ Trip        : "memiliki"
    Trip   ||--o{ TripStop    : "berisi"
    Stop   ||--o{ TripStop    : "muncul_dalam"
    Trip   }o--o{ ShapePoint  : "mengikuti (shape_id)"
```

### 14.2 Deskripsi Entitas

#### Agency (Operator Angkutan)
Mewakili operator transit. Dipetakan langsung ke `agency.txt` dalam GTFS.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | VARCHAR PK | User-defined (contoh: "trans-purbalingga") |
| name | VARCHAR | Nama tampilan (contoh: "Trans Purbalingga") |
| url | VARCHAR | Website operator (contoh: "https://purbalinggakab.go.id") |
| timezone | VARCHAR | String timezone IANA (contoh: "Asia/Jakarta") |

---

#### Route (Rute)
Jalur transit bernama yang dioperasikan oleh operator. Dipetakan ke `routes.txt`.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | VARCHAR PK | User-defined (contoh: "K1") |
| agency_id | VARCHAR FK → Agency.id | Operator pemilik |
| short_name | VARCHAR | Nama singkat (contoh: "K1") |
| long_name | VARCHAR | Nama lengkap (contoh: "Terminal - Alun-Alun") |
| color | VARCHAR | Warna hex tanpa # (contoh: "0055AA") |
| text_color | VARCHAR | Warna hex untuk teks di badge rute |
| route_type | INT | Tipe rute GTFS (3 = bus) |

**Cascade**: Menghapus rute menghapus semua Trip, TripStop, dan ShapePoint orphan.

---

#### Stop (Halte)
Lokasi fisik halte bus. Dipetakan ke `stops.txt`.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | VARCHAR PK | Auto-generated atau user-defined |
| name | VARCHAR | Nama tampilan (contoh: "Terminal Purbalingga") |
| lat | FLOAT8 | Latitude WGS84 (contoh: -7.39665) |
| lon | FLOAT8 | Longitude WGS84 (contoh: 109.35850) |

---

#### Trip (Perjalanan)
Satu layanan perjalanan dari suatu rute. Dipetakan ke `trips.txt`.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | VARCHAR PK | User-defined (contoh: "K1-WD-01") |
| route_id | VARCHAR FK → Route.id | Rute induk |
| service_id | VARCHAR | Identifier layanan kalender (contoh: "WD" = hari kerja) |
| direction_id | INT | 0 = outbound, 1 = inbound |
| headsign | VARCHAR | Teks papan tujuan (contoh: "Menuju Alun-Alun") |
| shape_id | VARCHAR | FK-by-convention → ShapePoint.shape_id |

---

#### TripStop (stop_times dalam GTFS)
Halte dalam suatu perjalanan dengan waktu dan urutan. Dipetakan ke `stop_times.txt`.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | UINT PK | Auto-increment |
| trip_id | VARCHAR FK → Trip.id | Perjalanan induk |
| stop_id | VARCHAR FK → Stop.id | Halte yang dikunjungi |
| sequence | INT | Urutan halte dalam trip (mulai 1) |
| arrival_time | VARCHAR | Format HH:MM:SS |
| departure_time | VARCHAR | Format HH:MM:SS |

---

#### ShapePoint (Titik Bentuk Jalur)
Satu titik dalam jalur geografis rute. Dipetakan ke `shapes.txt`.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | UINT PK | Auto-increment |
| shape_id | VARCHAR | Mengelompokkan titik-titik menjadi satu shape |
| lat | FLOAT8 | Latitude WGS84 |
| lon | FLOAT8 | Longitude WGS84 |
| sequence | INT | Urutan titik dalam shape |

---

#### ActivityLog (Log Aktivitas)
Jejak audit semua mutasi sistem.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| id | UINT PK | Auto-increment |
| timestamp | TIMESTAMP | Waktu aksi (UTC) |
| action | VARCHAR | Contoh: "Created Route K1" |
| details | TEXT | Konteks tambahan (JSON atau plain text) |

---

#### Setting (Pengaturan)
Penyimpanan konfigurasi key-value.

| Kolom | Tipe | Catatan |
|-------|------|---------|
| key | VARCHAR PK | Identifier setting (contoh: "autosave_delay", "map_provider") |
| value | TEXT | Nilai setting sebagai string |

---

### 14.3 Pemetaan File GTFS

| File GTFS | Entitas Sumber |
|-----------|----------------|
| `agency.txt` | Agency |
| `stops.txt` | Stop |
| `routes.txt` | Route + Agency |
| `trips.txt` | Trip + Route |
| `stop_times.txt` | TripStop + Stop + Trip |
| `shapes.txt` | ShapePoint |
| `calendar.txt` | Dibuat dari nilai Trip.service_id |

---

## 15. Data Flow Diagram (Aliran Data)

### 15.1 Arsitektur Sistem Keseluruhan

```
Pengguna/Klien
     │
     ├─── CMS Dashboard (5173) ──► REST JSON ──►  Backend API (8080)
     │                                                     │
     └─── Web Viewer (3001) ──► REST JSON ──►             │
                            └─► Protobuf ──►              │
                                                          │
                                                   GORM ORM Layer
                                                          │
                                                          ▼
                                                   PostgreSQL 15
```

---

### 15.2 Aliran Operasi CRUD CMS

```
Aksi Pengguna ("Buat Rute K1")
        │
        ▼
  Komponen React (Routes.tsx)
        │
        │  api.post('/routes', { id: 'K1', short_name: 'K1', color: '0055AA', ... })
        ▼
  Axios HTTP Client (api.ts)
        │
        │  POST /api/routes
        ▼
  Gin Router (backend/main.go)
        │
        │  Validasi request body
        ▼
  Route Handler (backend/handlers/routes.go)
        │
        │  db.Create(&route)
        │  db.Create(&ActivityLog{ action: "Created Route K1" })
        │
        │  Return JSON 200 { id: "K1", short_name: "K1", ... }
        ▼
  Axios → Komponen React
        │
        │  Update local state
        │  Map layer re-render
        ▼
  Pengguna melihat rute K1 di daftar + peta
```

---

### 15.3 Aliran Penggambaran Jalur Rute (GIS)

```
Pengguna klik peta (Terminal Purbalingga)
        │
        ▼
  Leaflet onClick handler (UnifiedMap.tsx)
        │
        │  Emit onMapClick({ lat: -7.3966, lon: 109.3585 })
        ▼
  WorkspaceContext
        │
        ├── Jika road-snap aktif:
        │   GET OSRM API → koordinat mengikuti jalan
        │   Append ke daftar shape points
        │
        └── Jika road-snap non-aktif:
            Append koordinat klik mentah
        │
        ▼
  State shape diperbarui
        │
        │  Peta re-render polyline warna K1 (#0055AA)
        ▼
  Auto-save (debounce) atau Manual Save
        │
        │  POST /api/shapes { shape_id: "SHP_K1", points: [...] }
        ▼
  Backend bulk-insert ShapePoints
        │
        ▼
  PostgreSQL (tabel shape_points)
```

---

### 15.4 Aliran Kalkulasi Jadwal Kaskade

```
Penjadwal ubah waktu berangkat Terminal 06:00 → 06:15
        │
        ▼
  Input handler Trips.tsx
        │
        │  1. Update array trip-stop lokal di React state
        │  2. Hitung delta (+15 menit)
        ▼
  Flow-Based Timing Engine (client-side)
        │
        │  3. Untuk setiap halte berikutnya (i > 1):
        │     arrival_baru[i] = departure_baru[i-1] + travel_duration[i]
        │     departure_baru[i] = arrival_baru[i] + dwell_time[i]
        │
        │  Hasil: Knalpot 06:20, Segamas 06:25, Alun-Alun 06:33
        ▼
  Semua waktu terhitung ulang di memori (< 10ms)
        │
        │  PUT /api/trips/:id/stops { stops: [...array yang diperbarui] }
        ▼
  Backend bulk-replace TripStop rows (dalam transaksi)
        │
        ▼
  PostgreSQL (tabel trip_stops)
        │
        ▼
  Response 200 → UI konfirmasi simpan
```

---

### 15.5 Aliran Ekspor GTFS

```
Pengguna klik "Export GTFS Bundle"
        │
        ▼
  CMS Dashboard
        │
        │  GET /api/export/gtfs
        ▼
  Export Handler (backend)
        │
        │  1. Query semua tabel:
        │     SELECT * FROM agencies
        │     SELECT * FROM routes JOIN agencies
        │     SELECT * FROM stops
        │     SELECT * FROM trips JOIN routes
        │     SELECT * FROM trip_stops JOIN stops JOIN trips
        │     SELECT * FROM shape_points ORDER BY shape_id, sequence
        │
        │  2. Generate konten CSV untuk setiap file GTFS:
        │     agency.txt, stops.txt, routes.txt,
        │     trips.txt, stop_times.txt, shapes.txt, calendar.txt
        │
        │  3. Tulis file ke buffer ZIP in-memory
        ▼
  HTTP Response
  Content-Type: application/zip
  Content-Disposition: attachment; filename="gtfs_export.zip"
        │
        ▼
  Browser mengunduh file ZIP
        │
        ▼
  Pengguna submit ke Google Maps / Dinas Perhubungan
```

---

### 15.6 Aliran GTFS Realtime Vehicle Positions

```
                    60-second simulation tick (goroutine)
                           │
                           ▼
              Simulation Engine (backend/realtime/)
                           │
                           │  1. Baca semua trip aktif dengan shape_ids
                           │  2. Muat ShapePoints yang sesuai
                           │  3. Interpolasi posisi di sepanjang shape
                           │     berdasarkan waktu dalam siklus layanan
                           │  4. Hitung bearing (sudut arah) antar titik
                           ▼
              In-memory vehicle state map
              { "K1-WD-01": { lat: -7.392, lon: 109.361, bearing: 45° } }
                           │
                           │  GET /api/realtime/vehicles (poll tiap 5 detik)
                           ▼
              Realtime Handler
                           │
                           │  5. Bangun GTFS Realtime FeedMessage (protobuf)
                           │     FeedEntity { id, vehicle.trip.trip_id,
                           │       vehicle.position.{lat, lon, bearing} }
                           ▼
              HTTP Response: Content-Type: application/x-protobuf
                           │
                           │  Web Viewer decode dengan protobufjs
                           │  Bandingkan posisi baru vs sebelumnya
                           │  Animasi lerp (linear interpolation)
                           │  Rotasi ikon ke bearing angle
                           ▼
              Penumpang melihat bus bergerak mulus di peta
```

---

## 16. Persyaratan Fungsional & Non-Fungsional

### 16.1 Persyaratan Fungsional (FR)

#### Manajemen Operator (FR-01 – FR-03)
- **FR-01**: Buat, baca, perbarui, dan hapus operator angkutan.
- **FR-02**: Setiap operator memiliki: nama, URL website, timezone.
- **FR-03**: Menghapus operator cascade ke semua rute, trip, dan trip-stop.

#### Manajemen Halte (FR-04 – FR-08)
- **FR-04**: Buat, baca, perbarui, dan hapus halte bus.
- **FR-05**: Setiap halte memiliki: nama, latitude, longitude.
- **FR-06**: Halte dapat ditempatkan via klik peta atau input koordinat.
- **FR-07**: Lihat rute mana yang melayani halte tertentu.
- **FR-08**: Lihat waktu kedatangan/keberangkatan terjadwal di halte.

#### Manajemen Rute (FR-09 – FR-14)
- **FR-09**: Buat, baca, perbarui, dan hapus rute.
- **FR-10**: Setiap rute memiliki: nama pendek, nama panjang, warna tampilan, warna teks, tipe rute, dan operator induk.
- **FR-11**: Gambar jalur rute (shape) dengan mengklik peta.
- **FR-12**: Toggle road-snapping (OSRM) untuk mengikuti geometri jalan otomatis.
- **FR-13**: Drag shape points untuk menyesuaikan jalur.
- **FR-14**: Menghapus rute cascade ke trip, trip-stop, dan shape orphan.

#### Manajemen Trip & Jadwal (FR-15 – FR-20)
- **FR-15**: Buat, baca, perbarui, dan hapus trip dalam rute.
- **FR-16**: Setiap trip memiliki: headsign, service ID, direction ID, dan referensi shape.
- **FR-17**: Tambahkan halte ke trip dengan urutan sequence.
- **FR-18**: Set waktu kedatangan dan keberangkatan per halte-dalam-trip.
- **FR-19**: Mengubah waktu mulai mempropagasi ke semua waktu halte berikutnya.
- **FR-20**: Mengubah travel duration antara dua halte mempropagasi ke downstream.

#### Ekspor GTFS (FR-21 – FR-23)
- **FR-21**: Hasilkan bundle ZIP sesuai GTFS on demand.
- **FR-22**: Bundle berisi: `agency.txt`, `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `shapes.txt`, `calendar.txt`.
- **FR-23**: Semua file sesuai spesifikasi GTFS Static.

#### GTFS Realtime (FR-24 – FR-26)
- **FR-24**: Sajikan feed posisi kendaraan GTFS Realtime (format protobuf).
- **FR-25**: Posisi kendaraan disimulasikan/diinterpolasikan di sepanjang shape trip pada siklus 60 detik.
- **FR-26**: Web Viewer poll feed setiap 5 detik.

#### Web Viewer Publik (FR-27 – FR-31)
- **FR-27**: Tampilkan semua rute aktif sebagai polyline di peta layar penuh.
- **FR-28**: Tampilkan semua halte sebagai marker.
- **FR-29**: Tampilkan posisi kendaraan live dengan rotasi bearing.
- **FR-30**: Izinkan penumpang memilih rute untuk fokus tampilan peta.
- **FR-31**: Cari halte atau rute berdasarkan nama.

#### Pengaturan Sistem (FR-32 – FR-34)
- **FR-32**: Konfigurasi penyedia tile peta (OSM, satelit, dll.).
- **FR-33**: ~~Toggle dark mode.~~ Dihapus pada 2026-11-03; aplikasi hanya memakai tema terang.
- **FR-34**: Konfigurasi delay autosave.

#### Activity Log (FR-35 – FR-36)
- **FR-35**: Catat semua operasi create/update/delete dengan timestamp dan detail.
- **FR-36**: Tampilkan 50 entri log aktivitas terakhir di dashboard.

---

### 16.2 Persyaratan Non-Fungsional (NFR)

| ID | Persyaratan | Target |
|----|-------------|--------|
| NFR-01 | Waktu respons API endpoint list | < 200 ms |
| NFR-02 | Generasi ekspor GTFS | < 2 detik untuk hingga 100 rute |
| NFR-03 | Latensi feed Realtime (end-to-end) | < 5 detik |
| NFR-04 | CMS berfungsi di viewport 1280×768 | Tidak ada horizontal scroll |
| NFR-05 | Web Viewer dapat digunakan di mobile (lebar 375px) | Layout responsif |
| NFR-06 | Semua operasi data wajib transaksional | Tidak ada partial write |
| NFR-07 | Ekspor GTFS lulus validator resmi | Zero critical error |
| NFR-08 | Animasi kendaraan berjalan di 30+ FPS | Tidak ada efek choppy |

---

## 17. Personas (Profil Pengguna)

### 17.1 Perencana Transit (Primary CMS User)

**Nama Persona**: Budi Santoso  
**Peran**: Staff Dinas Perhubungan Kabupaten Purbalingga, divisi perencanaan rute  
**Usia**: 34 tahun  
**Pendidikan**: S1 Teknik Sipil / Planologi

**Tujuan**:
- Merencanakan dan memodifikasi rute angkutan kota secara geografis.
- Menggambar jalur rute yang mengikuti jalan, menambahkan/menghapus halte.
- Mendefinisikan trip untuk setiap rute.

**Kebutuhan**:
- Peta interaktif untuk klik dan drag geometri rute.
- Road-snapping otomatis untuk akurasi jalur.
- Validasi visual bahwa rute tidak melewati area yang tidak sesuai.

**Kemampuan Teknis**: Menengah — terbiasa dengan GIS sederhana, tidak familiar dengan command line.

**Kutipan**: *"Saya butuh bisa lihat langsung di peta mana saja bus kita lewat, dan kalaupun ada yang salah, saya bisa drag titik-titiknya."*

---

### 17.2 Penjadwal Transit (Primary CMS User)

**Nama Persona**: Ratna Dewi  
**Peran**: Staff Dinas Perhubungan, divisi penjadwalan  
**Usia**: 28 tahun  
**Pendidikan**: S1 Manajemen Transportasi

**Tujuan**:
- Membuat dan memelihara timetable untuk setiap trip.
- Mengelola banyak halte per trip dengan efisien.
- Memastikan jadwal konsisten dan akurat.

**Kebutuhan**:
- Input waktu per halte yang cepat.
- Kalkulasi kaskade otomatis saat ada perubahan.
- Ekspor jadwal ke format standar (GTFS) tanpa konversi manual.

**Kemampuan Teknis**: Dasar — familiar dengan spreadsheet, lebih suka UI form sederhana.

**Kutipan**: *"Kalau ada perubahan jadwal di terminal, jangan sampai saya harus ubah satu-satu 15 halte berikutnya."*

---

### 17.3 Manajer Data / Administrator

**Nama Persona**: Hendra Pratama  
**Peran**: Koordinator IT Dinas Perhubungan  
**Usia**: 42 tahun  
**Pendidikan**: S1 Sistem Informasi

**Tujuan**:
- Memastikan ekspor GTFS yang valid untuk dikirim ke platform pihak ketiga.
- Memantau perubahan data yang dilakukan staf.
- Mengonfigurasi pengaturan sistem.

**Kebutuhan**:
- Tombol ekspor satu klik.
- Activity log yang jelas.
- Indikasi validasi data yang mudah dipahami.

**Kemampuan Teknis**: Menengah-Tinggi — familiar dengan sistem informasi, dapat mengoperasikan terminal bila diperlukan.

**Kutipan**: *"Saya perlu yakin bahwa data yang kita kirim ke Google Maps itu bersih dan tidak ada error. Kalau ada yang salah, saya perlu bisa lacak siapa yang mengubahnya."*

---

### 17.4 Penumpang (Web Viewer User)

**Nama Persona**: Siti Marlena  
**Peran**: Warga Kabupaten Purbalingga, pengguna angkutan kota rutin  
**Usia**: 22 tahun  
**Pendidikan**: SMA / Mahasiswa

**Tujuan**:
- Mengetahui rute angkutan kota yang tersedia di Purbalingga.
- Melihat posisi bus live untuk estimasi waktu tunggu.
- Menemukan halte terdekat.

**Kebutuhan**:
- Peta sederhana dan cepat dimuat di smartphone.
- Informasi rute yang jelas (warna, nama).
- Posisi bus real-time yang mudah dipahami.

**Kemampuan Teknis**: Dasar — familiar dengan aplikasi maps di smartphone.

**Kutipan**: *"Saya mau tahu bus K1 sekarang ada di mana, supaya saya tahu harus tunggu berapa menit lagi di halte."*

---

## 18. Use Cases (Kasus Penggunaan)

### UC-01: Onboarding Operator Angkutan Baru

**Aktor**: Manajer Data (Hendra)  
**Stories Terkait**: US-01, US-08, US-04, US-13, US-17  
**Prasyarat**: Sistem berjalan; belum ada operator.

**Alur Utama**:
1. Hendra membuka CMS dan navigasi ke **Agencies**.
2. Klik **Add Agency**, isi nama "Trans Purbalingga", URL, timezone "Asia/Jakarta" → submit.
3. Navigasi ke **Routes**, klik **New Route**.
4. Set short name "K1", long name "Terminal - Alun-Alun", warna #0055AA, pilih operator → simpan.
5. Navigasi ke **Stops**, aktifkan mode "Add Stop".
6. Klik 4 lokasi di peta Purbalingga: Terminal, Patung Knalpot, Pasar Segamas, Alun-Alun → beri nama masing-masing.
7. Navigasi ke **Routes → Route Studio**, pilih rute K1 → buka tab Path.
8. Klik waypoints di sepanjang koridor. Road-snapping mengisi geometri jalan.
9. Navigasi ke **Trips**, buat trip untuk rute K1 (headsign "Menuju Alun-Alun", service_id "WD").
10. Tambahkan 4 halte ke trip secara berurutan, set waktu kedatangan dan keberangkatan.
11. Kembali ke **Dashboard**, klik **Export GTFS Bundle** → unduh ZIP.

**Hasil**: Bundle GTFS siap dikirimkan ke Google Maps atau platform journey planner lainnya.

**Alur Alternatif — Road-Snapping Tidak Tersedia**:
Pada langkah 8, jika OSRM tidak terjangkau, jalur digambar sebagai garis lurus antar waypoint. Perencana dapat drag shape points untuk memperbaiki geometri secara manual.

---

### UC-02: Menjadwal Ulang Trip setelah Perubahan Timetable

**Aktor**: Penjadwal Transit (Ratna)  
**Stories Terkait**: US-15, US-16  
**Prasyarat**: Trip "K1-WD-01" ada dengan 4 halte dan waktu yang ditetapkan.

**Alur Utama**:
1. Ratna membuka **Trips** → pilih trip "K1-WD-01".
2. Pilih tab Stops.
3. Ubah waktu berangkat Halte #1 (Terminal) dari 06:00 menjadi 06:15.
4. Sistem secara otomatis menghitung ulang semua waktu halte berikutnya menggunakan travel duration yang ada.
5. Ratna meninjau jadwal yang diperbarui, konfirmasi kebenaran.
6. Klik **Save** — perubahan disimpan via `PUT /api/trips/:id/stops`.

**Hasil**: Semua 4 waktu halte diperbarui dalam < 1 detik tanpa aritmatika manual.

---

### UC-03: Penumpang Mencari Rute Bus

**Aktor**: Penumpang (Siti)  
**Stories Terkait**: US-21, US-22, US-23, US-24  
**Prasyarat**: Web Viewer terbuka; minimal satu rute dengan shape dan halte ada.

**Alur Utama**:
1. Siti membuka URL Web Viewer di browser smartphone.
2. Peta layar penuh dimuat dengan semua polyline rute (K1 biru, K2 merah, K3 hijau) dan marker halte.
3. Siti tap ikon search dan ketik "Terminal".
4. Dropdown menampilkan "Terminal Purbalingga".
5. Siti pilih "Terminal Purbalingga" → peta pan dan zoom ke halte tersebut.
6. Siti tap rute "K1" di daftar rute → rute K1 disorot, rute lain disamarkan.
7. Ikon bus muncul di rute K1, bergerak dengan rotasi bearing.

**Hasil**: Siti tahu bus K1 sedang ada di mana dan perkiraan waktu tiba.

---

### UC-04: Ekspor dan Validasi Data GTFS

**Aktor**: Manajer Data (Hendra)  
**Stories Terkait**: US-17, US-18  
**Prasyarat**: Dataset lengkap ada (operator, rute, trip, halte, shape, waktu).

**Alur Utama**:
1. Hendra membuka **Dashboard** di CMS.
2. Klik **Export GTFS Bundle**.
3. Browser mengunduh `gtfs_export.zip`.
4. Hendra menjalankan `npm run validate:gtfs` di terminal.
5. Validator melaporkan zero ERROR-level issues.
6. Hendra mengirimkan ZIP ke Google Transit Partner Dashboard.

**Hasil**: Data GTFS diterima oleh platform pihak ketiga.

---

### UC-05: Pemantauan Aktivitas Sistem

**Aktor**: Administrator (Hendra)  
**Stories Terkait**: US-25  
**Prasyarat**: Beberapa perubahan data telah dilakukan hari ini.

**Alur Utama**:
1. Hendra membuka Dashboard CMS.
2. Scroll ke widget Activity Log.
3. Melihat 50 aksi terakhir: "Created Route K1", "Updated Stop Terminal Purbalingga", "Deleted Trip K1-PM", dll.
4. Setiap entri menunjukkan tipe aksi, entitas, dan timestamp.

**Hasil**: Hendra mengonfirmasi bahwa semua perubahan yang diharapkan telah dilakukan.

---

### UC-06: Integrasi Real-Time Tracking oleh Pihak Ketiga

**Aktor**: Sistem / Konsumen Pihak Ketiga  
**Stories Terkait**: US-19, US-20  
**Prasyarat**: Backend berjalan dengan trip dan shape ter-seed.

**Alur Utama**:
1. Konsumen GTFS-RT memanggil `GET /api/realtime/vehicles`.
2. Backend mengembalikan FeedMessage GTFS Realtime valid dalam format protobuf biner.
3. Konsumen men-decode pesan dan mengekstrak posisi kendaraan.
4. Konsumen merender ikon kendaraan di koordinat yang dilaporkan dengan rotasi bearing.
5. Konsumen mengulang request setiap 5 detik untuk pembaruan live.

**Hasil**: Posisi kendaraan live ditampilkan dengan animasi mulus dan panah arah yang benar.

---

## 19. Skenario Data Purbalingga (Dummy)

### 19.1 Dataset Agency

```
agency_id: "trans-purbalingga"
agency_name: "Trans Purbalingga"
agency_url: "https://purbalinggakab.go.id"
agency_timezone: "Asia/Jakarta"
agency_lang: "id"
agency_phone: "(0281) 891019"
```

---

### 19.2 Dataset Stops

| stop_id | stop_name | stop_lat | stop_lon | Keterangan |
|---------|-----------|----------|----------|------------|
| STP-001 | Terminal Purbalingga | -7.39665 | 109.35850 | Titik awal utama semua rute |
| STP-002 | Patung Knalpot | -7.39300 | 109.36000 | Landmark ikonik, persimpangan |
| STP-003 | Pasar Segamas | -7.39050 | 109.36150 | Pasar utama, volume tinggi |
| STP-004 | Alun-Alun Purbalingga | -7.38805 | 109.36330 | Pusat kota |
| STP-005 | RSUD Goeteng | -7.38500 | 109.36800 | Rumah sakit daerah |
| STP-006 | GOR Goentoer Darjono | -7.38000 | 109.35600 | Pusat olahraga |
| STP-007 | SMA N 1 Purbalingga | -7.39100 | 109.36400 | Sekolah |
| STP-008 | Simpang Lima | -7.38950 | 109.36200 | Persimpangan strategis |

---

### 19.3 Dataset Routes

| route_id | agency_id | route_short_name | route_long_name | route_color | route_type |
|----------|-----------|-----------------|-----------------|-------------|------------|
| K1 | trans-purbalingga | K1 | Terminal – Alun-Alun | 0055AA | 3 |
| K2 | trans-purbalingga | K2 | Terminal – RSUD | E53935 | 3 |
| K3 | trans-purbalingga | K3 | Purbalingga – Bukateja | 2E7D32 | 3 |

---

### 19.4 Dataset Trips

| trip_id | route_id | service_id | direction_id | trip_headsign | shape_id |
|---------|----------|------------|--------------|---------------|----------|
| K1-WD-01 | K1 | WD | 0 | Menuju Alun-Alun | SHP_K1_OUT |
| K1-WD-02 | K1 | WD | 1 | Menuju Terminal | SHP_K1_IN |
| K1-WE-01 | K1 | WE | 0 | Menuju Alun-Alun | SHP_K1_OUT |
| K2-WD-01 | K2 | WD | 0 | Menuju RSUD | SHP_K2_OUT |
| K2-WD-02 | K2 | WD | 1 | Menuju Terminal | SHP_K2_IN |
| K3-WD-01 | K3 | WD | 0 | Menuju Bukateja | SHP_K3_OUT |

---

### 19.5 Dataset Stop Times — Trip K1-WD-01

| trip_id | stop_id | stop_sequence | arrival_time | departure_time |
|---------|---------|---------------|--------------|----------------|
| K1-WD-01 | STP-001 | 1 | 06:00:00 | 06:00:00 |
| K1-WD-01 | STP-002 | 2 | 06:05:00 | 06:06:00 |
| K1-WD-01 | STP-003 | 3 | 06:10:00 | 06:12:00 |
| K1-WD-01 | STP-004 | 4 | 06:18:00 | 06:18:00 |

### 19.6 Dataset Stop Times — Trip K1-WD-02 (Balik)

| trip_id | stop_id | stop_sequence | arrival_time | departure_time |
|---------|---------|---------------|--------------|----------------|
| K1-WD-02 | STP-004 | 1 | 07:00:00 | 07:00:00 |
| K1-WD-02 | STP-003 | 2 | 07:08:00 | 07:10:00 |
| K1-WD-02 | STP-002 | 3 | 07:14:00 | 07:15:00 |
| K1-WD-02 | STP-001 | 4 | 07:20:00 | 07:20:00 |

---

### 19.7 Dataset Calendar

| service_id | monday | tuesday | wednesday | thursday | friday | saturday | sunday | start_date | end_date |
|------------|--------|---------|-----------|----------|--------|----------|--------|------------|----------|
| WD | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 20260101 | 20261231 |
| WE | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 20260101 | 20261231 |

---

### 19.8 Shape Points — SHP_K1_OUT (Terminal → Alun-Alun)

| shape_id | shape_pt_lat | shape_pt_lon | shape_pt_sequence |
|----------|-------------|-------------|-------------------|
| SHP_K1_OUT | -7.39665 | 109.35850 | 1 |
| SHP_K1_OUT | -7.39600 | 109.35880 | 2 |
| SHP_K1_OUT | -7.39500 | 109.35920 | 3 |
| SHP_K1_OUT | -7.39300 | 109.36000 | 4 |
| SHP_K1_OUT | -7.39200 | 109.36080 | 5 |
| SHP_K1_OUT | -7.39050 | 109.36150 | 6 |
| SHP_K1_OUT | -7.38900 | 109.36250 | 7 |
| SHP_K1_OUT | -7.38805 | 109.36330 | 8 |

---

### 19.9 Contoh Output `agency.txt`

```
agency_id,agency_name,agency_url,agency_timezone
trans-purbalingga,Trans Purbalingga,https://purbalinggakab.go.id,Asia/Jakarta
```

### 19.10 Contoh Output `routes.txt`

```
route_id,agency_id,route_short_name,route_long_name,route_type,route_color,route_text_color
K1,trans-purbalingga,K1,Terminal - Alun-Alun,3,0055AA,FFFFFF
K2,trans-purbalingga,K2,Terminal - RSUD,3,E53935,FFFFFF
K3,trans-purbalingga,K3,Purbalingga - Bukateja,3,2E7D32,FFFFFF
```

### 19.11 Contoh Output `stop_times.txt`

```
trip_id,arrival_time,departure_time,stop_id,stop_sequence
K1-WD-01,06:00:00,06:00:00,STP-001,1
K1-WD-01,06:05:00,06:06:00,STP-002,2
K1-WD-01,06:10:00,06:12:00,STP-003,3
K1-WD-01,06:18:00,06:18:00,STP-004,4
```

---

## 20. Retrospektif Pengembangan

### 20.1 Apa yang Berjalan Baik (What Went Well)

| # | Observasi |
|---|-----------|
| 1 | **User stories sebagai anchor** — Memecah kompleksitas sistem menjadi 27 user stories yang dapat diselesaikan satu per satu sangat efektif untuk menjaga fokus dan momentum. |
| 2 | **Acceptance criteria sebelum implementasi** — Menulis Given/When/Then sebelum coding mencegah scope creep dan memberikan definisi "selesai" yang jelas. |
| 3 | **Iterasi pendek (2 minggu)** — Setiap iterasi menghasilkan fitur yang dapat didemonstrasikan, memberikan feedback nyata apakah arah pengembangan sudah benar. |
| 4 | **Metafora "Blueprint di Meja Kaca"** — Metafora yang kuat membantu membuat keputusan arsitektur konsisten (z-index, overlay patterns, sidebar placement). |
| 5 | **GTFS validator sebagai feedback loop** — Validator resmi memberikan feedback objektif dan tidak ambigu apakah ekspor data sudah benar. |
| 6 | **Dokumentasi sebagai living artifact** — Memperbarui `docs/` setiap sesi kerja memastikan dokumentasi tetap relevan dan dapat digunakan sebagai referensi sidang. |

---

### 20.2 Tantangan (Challenges)

| # | Tantangan | Resolusi |
|---|-----------|----------|
| 1 | **Road-snapping OSRM** membutuhkan internet; saat offline, developer tidak dapat menguji fitur ini. | Implementasi fallback ke straight-line drawing saat OSRM tidak tersedia. |
| 2 | **Protobuf encoding** untuk GTFS Realtime memerlukan pemahaman mendalam tentang definisi proto. | Menggunakan library `gtfs-realtime-bindings` yang sudah menyediakan definisi proto. |
| 3 | **Animasi kendaraan smooth** — naif `setTimeout` polling menyebabkan efek choppy. | Implementasi lerp interpolation dengan `requestAnimationFrame`. |
| 4 | **Cascade delete** lintas banyak tabel memerlukan penanganan transaksi yang hati-hati. | Semua cascade delete dikerjakan dalam satu database transaction. |
| 5 | **State management CMS** — banyak komponen perlu berbagi state peta, mode aktif, dan entitas terpilih. | Centralized WorkspaceContext dengan callbacks yang stabil (memoized). |

---

### 20.3 Pelajaran yang Dipetik (Lessons Learned)

1. **XP cocok untuk proyek solo** — Praktik XP yang biasanya diasosiasikan dengan tim kecil (planning game, acceptance tests, small releases) juga sangat efektif untuk pengembang tunggal, terutama dalam mempertahankan disiplin scope.

2. **Acceptance criteria adalah kontrak** — Menulis Given/When/Then sebelum coding mencegah "ya sudah kira-kira fungsinya sama" menjelang deadline.

3. **Metafora sistem bukan hanya dokumentasi** — Metafora "Blueprint di Meja Kaca" aktif digunakan saat membuat keputusan arsitektur, bukan sekadar ditulis sekali dan dilupakan.

4. **Domain data nyata memberi motivasi** — Menggunakan koordinat dan nama lokasi nyata Purbalingga (Terminal Purbalingga, Alun-Alun, Pasar Segamas) membuat pengembangan lebih bermakna dibanding data placeholder "lorem ipsum".

5. **Dokumentasi hidup bukan overhead** — Memperbarui `docs/` setiap sesi kerja awalnya terasa lambat, tetapi terbukti menghemat waktu saat perlu menjelaskan sistem kepada pembimbing atau penguji.

---

### 20.4 Metrik Pengembangan

| Metrik | Nilai |
|--------|-------|
| Total user stories | 27 |
| Total story points | 51 |
| Jumlah iterasi | 24+ |
| Jumlah iterasi | 24+ |
| Total waktu pengembangan | ~9 bulan (Agustus 2025 – Mei 2026) |
| Jumlah endpoint API | ~25 endpoint |
| Jumlah komponen React (CMS) | ~15 komponen utama |
| Jumlah komponen React (Web) | ~8 komponen utama |
| File GTFS yang diekspor | 7 file |
| Hasil validasi GTFS | 0 critical error |
| Test suite | 5 suite, 11 test cases |

---

### 20.5 Kesesuaian dengan Nilai Inti XP

| Nilai XP | Implementasi | Evaluasi |
|----------|-------------|----------|
| **Communication** | User stories + acceptance criteria ditulis sebelum coding; docs/ diperbarui setiap sesi | ✅ Terpenuhi |
| **Simplicity** | Tidak ada fitur tanpa user story; tidak ada abstraksi melebihi kebutuhan story | ✅ Terpenuhi |
| **Feedback** | GTFS validator, acceptance tests, dan iterasi demo sebagai feedback loop | ✅ Terpenuhi |
| **Courage** | Refactor handler besar, ganti arsitektur komponen saat terbukti salah | ✅ Terpenuhi |
| **Respect** | Standar kode dipatuhi konsisten; dokumentasi dijaga untuk pembimbing/penguji | ✅ Terpenuhi |

---

*Dokumen ini merupakan konteks komprehensif metodologi Extreme Programming untuk tugas akhir GTFS-Web. Semua data rute, halte, dan jadwal Kabupaten Purbalingga bersifat dummy/simulasi untuk tujuan demonstrasi.*

**Terakhir Diperbarui**: 30 Mei 2026
