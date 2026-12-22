# User Acceptance Test (UAT) — GTFS-Web

Status: draft instrument. No UAT has been run yet, so there are no results here.

## Purpose

Show whether the people the system is built for can do the work it is meant to support. It answers the gap left by the black box, load and stress tests, which the developer runs alone.

## Participants

| Role | Who | Tasks |
| :--- | :--- | :--- |
| Pengelola data | Staff of Dinas Perhubungan Kabupaten Purbalingga | T1–T7 (CMS) |
| Penumpang | Ordinary users of public transport | T8–T9 (Web Viewer) |

Record how many people took part, their role and how long they used similar tools. A small group (about 5–10 per role) is normal for a case study. State the number honestly in the thesis.

## Procedure

1. Start the system with the realistic seed data (`docs/GUIDE.md`).
2. Give a 5 minute introduction. Do not demonstrate the tasks.
3. Participant works through the task sheet. The observer notes time, help needed and comments.
4. Participant fills in the SUS questionnaire.
5. Short interview (3 questions below). Participant signs the acceptance form.

## Task sheet

Result per task: **Berhasil** (done alone), **Dibantu** (done with a hint), **Gagal** (not done). Write the time and any comment.

| ID | Task given to the participant | Related test |
| :--- | :--- | :--- |
| T1 | Tambahkan operator angkutan baru. | AT-01 |
| T2 | Tambahkan sebuah halte dengan mengklik peta. | AT-02 |
| T3 | Buat rute baru dengan nama pendek, nama panjang, dan warna. | AT-03 |
| T4 | Gambar jalur rute di peta dengan mengikuti jalan. | AT-04, AT-05 |
| T5 | Tambahkan halte ke trip dan atur jam berangkat. Pastikan jam halte berikutnya ikut berubah. | AT-07 |
| T6 | Unduh bundle GTFS. | AT-09 |
| T7 | Lihat riwayat perubahan data (activity log). | — |
| T8 | Di Web Viewer, cari rute lalu tampilkan jalurnya. | AT-12 |
| T9 | Di Web Viewer, temukan posisi kendaraan yang sedang berjalan. | AT-10, AT-11 |

Task success rate = number of **Berhasil** / (participants × tasks). Report **Dibantu** separately.

## SUS questionnaire (System Usability Scale)

Scale per item: 1 = sangat tidak setuju … 5 = sangat setuju.

1. Saya pikir saya akan sering menggunakan sistem ini.
2. Saya merasa sistem ini terlalu rumit.
3. Saya merasa sistem ini mudah digunakan.
4. Saya pikir saya membutuhkan bantuan orang teknis untuk dapat menggunakan sistem ini.
5. Saya merasa fungsi-fungsi dalam sistem ini terintegrasi dengan baik.
6. Saya pikir ada terlalu banyak ketidakkonsistenan dalam sistem ini.
7. Saya membayangkan kebanyakan orang akan belajar menggunakan sistem ini dengan cepat.
8. Saya merasa sistem ini sangat merepotkan untuk digunakan.
9. Saya merasa sangat percaya diri menggunakan sistem ini.
10. Saya perlu belajar banyak hal sebelum dapat menggunakan sistem ini dengan baik.

Scoring per participant: odd items contribute (answer − 1), even items contribute (5 − answer). Add the ten contributions and multiply by 2.5, giving 0–100. Report the mean over participants. A mean above about 68 is usually read as above average usability.

## Interview questions

1. Apa kesulitan terbesar Anda dalam mengelola data rute dan halte sebelum sistem ini?
2. Apakah sistem ini mengurangi kesulitan tersebut? Jelaskan.
3. Apa yang perlu diperbaiki sebelum sistem dipakai sehari-hari?

## Acceptance form

| Item | Value |
| :--- | :--- |
| Nama, jabatan | |
| Tanggal | |
| Pernyataan | Fungsi yang diuji telah sesuai dengan kebutuhan Dinas Perhubungan: Ya / Sebagian / Tidak |
| Catatan | |
| Tanda tangan | |

## Where it goes in the thesis

Whatever method is used in BAB IV must be introduced earlier, so the thesis needs these additions (draft wording not written yet, and citations must be verified before use):

| Chapter | Change |
| :--- | :--- |
| BAB II, new 2.2.x | User Acceptance Testing, and System Usability Scale if SUS is used. Needs real references. |
| BAB II 2.2.6, Testing paragraph | Mention UAT next to black box, load and stress. |
| BAB III 3.1.2, Testing stage | State who the participants are, the tasks, the questionnaire and how it is scored. |
| BAB IV, new 4.1.4.x | UAT results: task table, SUS score, interview summary. |
| BAB IV 4.2 and BAB V | Rewrite the claim "permasalahan dapat diatasi" using these results. |

Black box testing also has no theory section in BAB II, which is worth fixing at the same time.
