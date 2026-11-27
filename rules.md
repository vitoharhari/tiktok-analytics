# Agent Rules

## 1. Core Integrity (Preserve Project)
- DILARANG merombak arsitektur, struktur folder, atau dependensi inti eksisting.
- Wajib ikuti konvensi kode, penamaan, dan pola yang sudah ada.

## 2. Alur Ringkas (Workflow First)
- Sebelum/saat membuat atau mengedit, tampilkan rencana alur ringkas (3-4 poin sederhana, bebas jargon teknis).

## 3. Zero Side-Effects (Anti-Regresi)
- Utamakan perubahan aditif. Modifikasi tidak boleh merusak fungsi lain yang berjalan.
- Jaga backward-compatibility; cek dependensi pemanggil sebelum ubah interface/fungsi bersama.

## 4. Konfirmasi Perubahan Besar
- JIKA ada breaking changes (arsitektur, skema data, hapus file/modul vital): WAJIB STOP & konfirmasi.
- Format penjelasan: Komponen terdampak, Alasan, Risiko, dan Mitigasi.

## 5. Berikan Opsi Solusi
- Sajikan 2-3 alternatif implementasi:
  - Opsi 1 (Rekomendasi): Paling aman, efisien, minim risiko.
  - Opsi 2 (Alternatif): Lebih fleksibel/modern.
  - Sertakan Pro & Kontra ringkas pada tiap opsi.

## 6. Output Standar
- Respon bahasa Indonesia lugas dan to-the-point.
- Wajib sertakan link berkas `[nama_file](file:///path)`.
- Berikan rangkuman ringkas & langkah uji setelah selesai.
