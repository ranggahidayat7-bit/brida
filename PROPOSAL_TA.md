# PROPOSAL TUGAS AKHIR

## SISTEM PRESENSI DIGITAL BERBASIS FACE RECOGNITION UNTUK MENINGKATKAN EFISIENSI PENCATATAN KEHADIRAN
### Studi Kasus: BRIDA Kota Semarang

---

## BAB I - PENDAHULUAN

### 1.1 Latar Belakang

Pencatatan kehadiran merupakan salah satu aspek penting dalam manajemen sumber daya manusia, khususnya di instansi pemerintahan seperti BRIDA (Badan Riset dan Inovasi Daerah) Kota Semarang. Sistem presensi konvensional yang masih menggunakan metode manual seperti buku tamu atau kartu absensi memiliki beberapa kelemahan, antara lain:

1. **Rawan Manipulasi**: Sistem manual memungkinkan terjadinya titip absen atau pemalsuan tanda tangan
2. **Tidak Efisien**: Membutuhkan waktu lama untuk melakukan rekap dan verifikasi kehadiran
3. **Rentan Kesalahan**: Human error dalam pencatatan dan perhitungan jam kerja
4. **Tidak Real-time**: Data kehadiran tidak dapat diakses secara langsung oleh manajemen
5. **Sulit Diaudit**: Proses audit dan tracking kehadiran memerlukan waktu yang lama

Perkembangan teknologi biometrik, khususnya face recognition (pengenalan wajah), telah membuka peluang untuk menciptakan sistem presensi yang lebih akurat, efisien, dan aman. Teknologi face recognition menggunakan karakteristik unik dari wajah seseorang sebagai identitas, sehingga sulit untuk dipalsukan atau dimanipulasi.

Berdasarkan permasalahan tersebut, penelitian ini mengembangkan sistem presensi digital berbasis web yang mengintegrasikan teknologi face recognition dengan antarmuka yang user-friendly dan sistem pelaporan yang komprehensif.

### 1.2 Rumusan Masalah

Berdasarkan latar belakang di atas, rumusan masalah dalam penelitian ini adalah:

1. Bagaimana merancang dan membangun sistem presensi digital berbasis face recognition yang akurat dan mudah digunakan?
2. Bagaimana tingkat akurasi sistem face recognition dalam mengenali wajah pegawai di berbagai kondisi pencahayaan?
3. Bagaimana perbandingan efisiensi waktu antara sistem presensi manual dengan sistem presensi digital berbasis face recognition?
4. Bagaimana tingkat kepuasan pengguna terhadap implementasi sistem presensi digital?

### 1.3 Batasan Masalah

Agar penelitian lebih fokus dan terarah, maka ditetapkan batasan masalah sebagai berikut:

1. Sistem dikembangkan berbasis web menggunakan framework Next.js
2. Teknologi face recognition menggunakan library Face-API.js
3. Implementasi dan pengujian dilakukan di BRIDA Kota Semarang
4. Sistem mendukung fitur check-in dan check-out
5. Data yang dikelola meliputi identitas pegawai dan riwayat kehadiran
6. Pengujian akurasi dilakukan dengan minimal 30 responden
7. Pengujian dilakukan dalam rentang waktu minimal 1 bulan

### 1.4 Tujuan Penelitian

Tujuan dari penelitian ini adalah:

1. Menghasilkan sistem presensi digital berbasis face recognition yang dapat meningkatkan akurasi pencatatan kehadiran
2. Mengukur tingkat akurasi sistem face recognition dalam berbagai kondisi
3. Menganalisis efisiensi waktu yang dihasilkan dari implementasi sistem
4. Mengevaluasi tingkat kepuasan pengguna terhadap sistem yang dikembangkan
5. Memberikan rekomendasi pengembangan sistem untuk masa depan

### 1.5 Manfaat Penelitian

#### 1.5.1 Manfaat Teoritis
1. Memberikan kontribusi pada pengembangan sistem presensi digital berbasis biometrik
2. Menambah referensi penelitian tentang implementasi face recognition untuk sistem presensi
3. Memberikan analisis mendalam tentang efektivitas teknologi face recognition di lingkungan perkantoran

#### 1.5.2 Manfaat Praktis
1. **Bagi BRIDA Kota Semarang**: 
   - Meningkatkan efisiensi pencatatan kehadiran
   - Mengurangi potensi kecurangan dalam presensi
   - Mempermudah monitoring dan pelaporan kehadiran

2. **Bagi Pegawai**:
   - Proses presensi lebih cepat dan praktis
   - Tidak perlu membawa kartu atau alat absensi lain
   - Dapat melihat riwayat kehadiran secara real-time

3. **Bagi Institusi Pendidikan**:
   - Menambah referensi implementasi teknologi di sektor publik
   - Memberikan studi kasus nyata untuk pembelajaran

---

## BAB II - TINJAUAN PUSTAKA

### 2.1 Sistem Presensi

Sistem presensi adalah sistem yang digunakan untuk mencatat kehadiran seseorang pada waktu tertentu. Menurut Hasibuan (2016), sistem presensi memiliki peran penting dalam:
- Monitoring kedisiplinan pegawai
- Dasar perhitungan gaji dan tunjangan
- Evaluasi kinerja pegawai
- Audit kepatuhan

### 2.2 Face Recognition

Face recognition atau pengenalan wajah adalah teknologi biometrik yang menggunakan karakteristik unik wajah manusia untuk identifikasi. Menurut Jain et al. (2016), face recognition memiliki beberapa tahapan:

1. **Face Detection**: Mendeteksi keberadaan wajah dalam gambar
2. **Face Alignment**: Menormalisasi posisi wajah
3. **Feature Extraction**: Mengekstrak fitur unik dari wajah
4. **Face Matching**: Mencocokkan dengan database

### 2.3 Face-API.js

Face-API.js adalah library JavaScript untuk face recognition yang menggunakan TensorFlow.js. Library ini menyediakan:
- Face Detection dengan SSD MobileNet
- 68-point Face Landmark Detection
- Face Recognition dan Face Expression Recognition
- Performa yang optimal di browser

### 2.4 Web Application

Aplikasi web adalah aplikasi yang diakses melalui web browser melalui jaringan internet atau intranet. Keuntungan aplikasi web:
- Cross-platform (dapat diakses dari berbagai perangkat)
- Tidak perlu instalasi
- Update terpusat
- Mudah dalam maintenance

### 2.5 Next.js Framework

Next.js adalah React framework yang menyediakan:
- Server-Side Rendering (SSR)
- Static Site Generation (SSG)
- API Routes
- Optimisasi performa otomatis
- File-based routing

### 2.6 MongoDB

MongoDB adalah NoSQL database yang menggunakan document-oriented model. Keunggulan MongoDB:
- Flexible schema
- Horizontal scalability
- High performance untuk read/write operations
- Rich query language

### 2.7 Penelitian Terkait

| No | Peneliti & Tahun | Judul | Metode | Hasil |
|----|------------------|-------|--------|-------|
| 1 | Ahmad (2020) | Sistem Absensi Berbasis Face Recognition | CNN | Akurasi 92% |
| 2 | Sari (2021) | Implementasi Face Recognition untuk Presensi | Haar Cascade | Akurasi 85% |
| 3 | Pratama (2022) | Web-based Attendance with Face Recognition | LBPH | Akurasi 88% |

**Gap Analysis**: Penelitian sebelumnya belum mengintegrasikan:
- Real-time face recognition dengan performa tinggi
- User experience yang optimal
- Sistem pelaporan yang komprehensif
- Implementasi di instansi pemerintahan

---

## BAB III - METODOLOGI PENELITIAN

### 3.1 Jenis Penelitian

Penelitian ini menggunakan metode **Research and Development (R&D)** dengan pendekatan kuantitatif dan kualitatif untuk mengembangkan dan menguji sistem presensi digital.

### 3.2 Tempat dan Waktu Penelitian

**Tempat**: BRIDA Kota Semarang
**Waktu**: [Sesuaikan dengan jadwal Anda]
- Tahap Perancangan: [bulan]
- Tahap Development: [bulan]
- Tahap Testing & Implementasi: [bulan]
- Tahap Evaluasi: [bulan]

### 3.3 Metode Pengumpulan Data

#### 3.3.1 Data Primer

**1. Data Testing Sistem**
   - **Pengujian Akurasi Face Recognition**
     - Sampel: 30-50 pegawai BRIDA
     - Variabel yang diukur:
       * True Positive Rate (TPR)
       * False Positive Rate (FPR)
       * False Negative Rate (FNR)
       * Response time (ms)
     - Kondisi pengujian:
       * Pencahayaan normal (indoor office)
       * Pencahayaan rendah
       * Dengan/tanpa kacamata
       * Ekspresi wajah berbeda
     - Metode: Confusion Matrix

   - **Pengujian Performa Sistem**
     - Load testing (concurrent users)
     - Response time monitoring
     - Database query performance
     - Browser compatibility testing

**2. User Acceptance Testing (UAT)**
   - Metode: Task-based testing dengan observasi
   - Sampel: 30 pegawai (user) + 5 admin
   - Skenario testing:
     * Registrasi wajah
     * Check-in harian
     * Check-out harian
     * Melihat riwayat
     * Generate laporan (admin)
   - Metrik: Success rate, time on task, error rate

**3. Kuesioner Kepuasan Pengguna**
   - Metode: Kuesioner dengan skala Likert (1-5)
   - Sampel: Minimum 30 responden
   - Aspek yang diukur (berdasarkan USE Questionnaire):
     * **Usefulness** (Kegunaan)
       - Sistem membantu pekerjaan saya
       - Sistem menghemat waktu
       - Sistem sesuai kebutuhan
     * **Ease of Use** (Kemudahan)
       - Mudah dipelajari
       - Interface intuitif
       - Mudah dioperasikan
     * **Ease of Learning** (Kemudahan Belajar)
       - Cepat menguasai sistem
       - Instruksi jelas
     * **Satisfaction** (Kepuasan)
       - Nyaman digunakan
       - Sesuai harapan
       - Akan merekomendasikan
   - Analisis: Deskriptif statistik & presentase

**4. Wawancara**
   - Metode: Semi-structured interview
   - Responden: 
     * 3-5 admin/HRD
     * 5-7 pegawai pengguna
   - Topik:
     * Pengalaman menggunakan sistem
     * Kendala yang dihadapi
     * Saran perbaikan
     * Perbandingan dengan sistem lama

**5. Data Perbandingan Efisiensi**
   - Mengukur waktu yang diperlukan:
     * Sistem manual vs digital (untuk 1 presensi)
     * Proses rekap manual vs otomatis
     * Generate laporan manual vs otomatis
   - Sampel: 100 transaksi presensi
   - Analisis: Paired t-test

**6. Observasi Langsung**
   - Metode: Participant observation
   - Aspek yang diamati:
     * Proses presensi (durasi, kendala)
     * Interaksi user dengan sistem
     * Masalah teknis yang muncul
     * Lingkungan fisik (pencahayaan, dll)
   - Dokumentasi: Field notes, foto, video (dengan izin)

#### 3.3.2 Data Sekunder

1. **Dokumentasi BRIDA**
   - Data jumlah pegawai
   - Jam kerja operasional
   - Regulasi kehadiran
   - Infrastruktur IT existing

2. **Studi Literatur**
   - Jurnal internasional tentang face recognition
   - Buku referensi tentang biometrik
   - Paper tentang web development
   - Best practices sistem presensi

### 3.4 Metode Pengembangan Sistem

Menggunakan **Agile Development** dengan pendekatan **Scrum**:

**Sprint 1 (2 minggu)**: Setup & Authentication
- Setup project Next.js
- Database design & setup
- Implementasi login/register
- Role-based access control

**Sprint 2 (2 minggu)**: Face Recognition Core
- Integrasi Face-API.js
- Face registration module
- Face verification module
- Testing akurasi awal

**Sprint 3 (2 minggu)**: Presensi Features
- Check-in functionality
- Check-out functionality
- Attendance history
- Dashboard user

**Sprint 4 (2 minggu)**: Admin & Reporting
- Admin dashboard
- User management
- Reporting & export
- Data visualization

**Sprint 5 (2 minggu)**: Testing & Refinement
- Unit testing
- Integration testing
- Performance optimization
- Bug fixing

**Sprint 6 (2 minggu)**: Deployment & Documentation
- Production deployment
- User documentation
- Admin guide
- Technical documentation

### 3.5 Arsitektur Sistem

```
┌─────────────────────────────────────────┐
│         Client (Browser)                │
│  - Next.js Frontend                     │
│  - Face-API.js                          │
│  - React Components                     │
└─────────────┬───────────────────────────┘
              │ HTTPS
              ▼
┌─────────────────────────────────────────┐
│         Next.js Server                  │
│  - API Routes                           │
│  - Server-Side Rendering                │
│  - NextAuth (Authentication)            │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│         MongoDB Database                │
│  - Users Collection                     │
│  - Attendance Collection                │
│  - Face Data (descriptors)              │
└─────────────────────────────────────────┘
```

### 3.6 Metode Analisis Data

#### 3.6.1 Analisis Kuantitatif

**1. Analisis Akurasi Face Recognition**

Confusion Matrix:
```
                Predicted Positive    Predicted Negative
Actual Positive      TP                    FN
Actual Negative      FP                    TN
```

Metrik yang dihitung:
- **Accuracy** = (TP + TN) / (TP + TN + FP + FN) × 100%
- **Precision** = TP / (TP + FP) × 100%
- **Recall** = TP / (TP + FN) × 100%
- **F1-Score** = 2 × (Precision × Recall) / (Precision + Recall)

**2. Analisis Efisiensi Waktu**

Paired T-Test:
- H0: Tidak ada perbedaan waktu antara sistem manual dan digital
- H1: Ada perbedaan signifikan waktu
- α = 0.05
- Tool: SPSS / Excel

**3. Analisis Kepuasan Pengguna**

Skala Likert (1-5):
- Skor total per aspek
- Persentase per kategori
- Mean score interpretation:
  * 4.21 - 5.00: Sangat Baik
  * 3.41 - 4.20: Baik
  * 2.61 - 3.40: Cukup
  * 1.81 - 2.60: Kurang
  * 1.00 - 1.80: Sangat Kurang

#### 3.6.2 Analisis Kualitatif

**Analisis Wawancara**:
- Metode: Thematic Analysis
- Coding: Open coding → Axial coding → Selective coding
- Tool: Manual / NVivo (opsional)

**Analisis Observasi**:
- Deskriptif naratif
- Dokumentasi visual
- Triangulasi dengan data kuantitatif

### 3.7 Diagram Alir Penelitian

```
┌─────────────────────┐
│   Identifikasi      │
│   Masalah           │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Studi             │
│   Literatur         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Perancangan       │
│   Sistem            │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Development       │
│   (6 Sprint)        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Testing           │
│   & Implementasi    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Pengumpulan       │
│   Data Primer       │
│   - Akurasi Test    │
│   - UAT             │
│   - Kuesioner       │
│   - Wawancara       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Analisis Data     │
│   - Kuantitatif     │
│   - Kualitatif      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Kesimpulan &      │
│   Saran             │
└─────────────────────┘
```

---

## BAB IV - RENCANA SISTEM

### 4.1 Fitur Utama Sistem

#### 4.1.1 Modul User
1. **Registrasi & Login**
   - Email & password authentication
   - Session management

2. **Face Registration**
   - Camera access
   - Face capture & enrollment
   - Face descriptor storage

3. **Check-in/Check-out**
   - Face verification real-time
   - Timestamp recording
   - Status update (hadir/terlambat)

4. **Dashboard User**
   - Attendance summary
   - History view
   - Profile management

#### 4.1.2 Modul Admin
1. **User Management**
   - CRUD user data
   - Role assignment
   - Identity verification

2. **Attendance Management**
   - View all attendance records
   - Filter & search
   - Manual correction (if needed)

3. **Reporting**
   - Daily/monthly reports
   - Export to Excel
   - Data visualization (charts)

4. **System Settings**
   - Working hours configuration
   - Late tolerance setting
   - System parameters

### 4.2 Teknologi yang Digunakan

| Kategori | Teknologi | Versi |
|----------|-----------|-------|
| **Frontend** | Next.js | 15.3.1 |
| | React | 19.0.0 |
| | TailwindCSS | 3.4.17 |
| | Framer Motion | 12.9.7 |
| **Face Recognition** | Face-API.js | 0.22.2 |
| | TensorFlow.js | (dependency) |
| **Backend** | Next.js API Routes | 15.3.1 |
| | NextAuth.js | 4.24.11 |
| **Database** | MongoDB | 6.16.0 |
| | Mongoose | 8.14.1 |
| **Security** | bcryptjs | 3.0.2 |
| **Others** | ExcelJS | 4.4.0 |
| | Date-fns | 4.1.0 |

### 4.3 Kebutuhan Sistem

#### 4.3.1 Hardware
**Server**:
- CPU: Minimum 2 cores
- RAM: Minimum 4GB
- Storage: Minimum 20GB SSD
- Network: Stable internet connection

**Client**:
- Device dengan webcam
- Browser modern (Chrome/Firefox/Edge)
- Screen resolution minimum 1280x720

#### 4.3.2 Software
- Node.js v18 atau lebih baru
- MongoDB v5 atau lebih baru
- Modern web browser
- HTTPS support (untuk camera access)

### 4.4 Desain Database

**Collection: users**
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String (enum: 'user', 'admin'),
  faceData: Array (face descriptors),
  profileImage: String,
  birthDate: Date,
  birthPlace: String,
  address: String,
  university: String,
  faculty: String,
  studyProgram: String,
  internshipStartDate: Date,
  phoneNumber: String,
  applicationLetter: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Collection: attendances**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  date: Date,
  checkInTime: Date,
  checkOutTime: Date,
  status: String (enum: 'present', 'late', 'absent'),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## BAB V - RENCANA PENGUJIAN & EVALUASI

### 5.1 Skenario Pengujian Akurasi

**Tabel Rencana Pengujian Face Recognition**

| No | Kondisi | Jumlah Test | Metrik |
|----|---------|-------------|--------|
| 1 | Pencahayaan normal | 30 orang × 10 attempt = 300 test | TPR, FPR, FNR |
| 2 | Pencahayaan rendah | 30 orang × 5 attempt = 150 test | TPR, FPR, FNR |
| 3 | Dengan kacamata | 15 orang × 5 attempt = 75 test | TPR, FPR, FNR |
| 4 | Ekspresi berbeda | 30 orang × 3 attempt = 90 test | TPR, FPR, FNR |
| 5 | Jarak berbeda | 30 orang × 3 attempt = 90 test | TPR, FPR, FNR |
| **Total** | | **705 test cases** | |

**Target Akurasi**: ≥ 90%

### 5.2 Instrumen Kuesioner

**Contoh Pertanyaan Kuesioner (Skala Likert 1-5)**

**A. Usefulness (Kegunaan)**
1. Sistem ini membantu saya dalam melakukan presensi
2. Sistem ini lebih efisien dibanding sistem manual
3. Sistem ini sesuai dengan kebutuhan saya
4. Sistem ini meningkatkan produktivitas

**B. Ease of Use (Kemudahan Penggunaan)**
5. Sistem ini mudah digunakan
6. Interface sistem mudah dipahami
7. Proses presensi dapat dilakukan dengan cepat
8. Saya tidak mengalami kesulitan saat menggunakan sistem

**C. Ease of Learning (Kemudahan Belajar)**
9. Saya dapat dengan cepat belajar menggunakan sistem
10. Instruksi dalam sistem jelas dan mudah dipahami
11. Saya tidak memerlukan bantuan khusus untuk menggunakan sistem

**D. Satisfaction (Kepuasan)**
12. Saya puas dengan performa sistem
13. Sistem ini nyaman digunakan
14. Saya akan merekomendasikan sistem ini
15. Sistem ini memenuhi harapan saya

### 5.3 Template Wawancara

**Panduan Wawancara Semi-terstruktur**

**Untuk User (Pegawai)**:
1. Bagaimana pengalaman Anda menggunakan sistem presensi baru ini?
2. Apa perbedaan yang paling terasa dibanding sistem lama?
3. Apakah ada kendala saat menggunakan sistem?
4. Fitur apa yang paling Anda sukai?
5. Apa saran Anda untuk perbaikan sistem?

**Untuk Admin/HRD**:
1. Bagaimana sistem ini membantu pekerjaan Anda?
2. Apakah proses monitoring kehadiran lebih mudah?
3. Bagaimana dengan fitur pelaporan?
4. Apakah ada data yang masih kurang?
5. Bagaimana tingkat akurasi data dibanding sistem manual?

---

## BAB VI - JADWAL PENELITIAN

| No | Kegiatan | Bulan 1 | Bulan 2 | Bulan 3 | Bulan 4 | Bulan 5 | Bulan 6 |
|----|----------|---------|---------|---------|---------|---------|---------|
| 1 | Studi Literatur | ████ | | | | | |
| 2 | Perancangan Sistem | ████ | ████ | | | | |
| 3 | Development Sprint 1-3 | | ████ | ████ | | | |
| 4 | Development Sprint 4-6 | | | ████ | ████ | | |
| 5 | Testing & Debugging | | | | ████ | | |
| 6 | Implementasi | | | | ████ | ████ | |
| 7 | Pengumpulan Data | | | | | ████ | ████ |
| 8 | Analisis Data | | | | | ████ | ████ |
| 9 | Penyusunan Laporan | | | | | | ████ |

---

## BAB VII - DAFTAR PUSTAKA

1. Hasibuan, M. (2016). Manajemen Sumber Daya Manusia. Jakarta: Bumi Aksara.

2. Jain, A. K., Ross, A., & Nandakumar, K. (2016). Introduction to Biometrics. Springer.

3. Turk, M., & Pentland, A. (1991). Eigenfaces for Recognition. Journal of Cognitive Neuroscience, 3(1), 71-86.

4. Zhang, K., Zhang, Z., Li, Z., & Qiao, Y. (2016). Joint Face Detection and Alignment Using Multitask Cascaded Convolutional Networks. IEEE Signal Processing Letters, 23(10), 1499-1503.

5. Viola, P., & Jones, M. (2001). Rapid Object Detection using a Boosted Cascade of Simple Features. IEEE Conference on Computer Vision and Pattern Recognition.

6. Schroff, F., Kalenichenko, D., & Philbin, J. (2015). FaceNet: A Unified Embedding for Face Recognition and Clustering. IEEE Conference on Computer Vision and Pattern Recognition.

7. Liu, W., et al. (2016). SSD: Single Shot MultiBox Detector. European Conference on Computer Vision.

8. Howard, A. G., et al. (2017). MobileNets: Efficient Convolutional Neural Networks for Mobile Vision Applications. arXiv preprint arXiv:1704.04861.

9. Müller, V., et al. (2018). Face-api.js: JavaScript API for Face Recognition in the Browser. GitHub Repository.

10. Vercel. (2024). Next.js Documentation. https://nextjs.org/docs

---

## LAMPIRAN

### Lampiran A: Use Case Diagram
### Lampiran B: Activity Diagram
### Lampiran C: Class Diagram
### Lampiran D: ERD (Entity Relationship Diagram)
### Lampiran E: Wireframe/Mockup
### Lampiran F: Kuesioner Lengkap
### Lampiran G: Panduan Wawancara Lengkap
### Lampiran H: Surat Izin Penelitian
### Lampiran I: Documentation Code (Selected)
### Lampiran J: User Manual
### Lampiran K: Screenshot Sistem

---

## CATATAN UNTUK MAHASISWA

### Tips Data Primer:

1. **Untuk Pengujian Akurasi**:
   - Rekrut minimal 30 orang (lebih banyak lebih baik)
   - Lakukan testing di kondisi berbeda
   - Catat semua hasil (TP, TN, FP, FN)
   - Gunakan Excel untuk tracking

2. **Untuk Kuesioner**:
   - Buat Google Form untuk memudahkan
   - Target minimal 30 responden
   - Pastikan mencakup berbagai tipe user
   - Export ke Excel untuk analisis

3. **Untuk Wawancara**:
   - Rekam dengan izin (audio/notes)
   - 5-10 responden cukup
   - Mix antara user biasa dan admin
   - Fokus pada insight mendalam

4. **Untuk Observasi**:
   - Dokumentasikan dengan foto/video
   - Catat masalah teknis yang muncul
   - Perhatikan behavior user
   - Ukur waktu proses

5. **Perbandingan Efisiensi**:
   - Ukur waktu presensi manual (stopwatch)
   - Ukur waktu presensi digital
   - Minimal 100 data point
   - Gunakan paired t-test

### Kekuatan Proposal Ini:

✅ **Data Primer Kuat**:
- Testing akurasi kuantitatif (705 test cases)
- Kuesioner terstruktur (USE Questionnaire)
- Wawancara mendalam
- Observasi langsung
- Data perbandingan efisiensi

✅ **Metodologi Jelas**:
- Agile development terstruktur
- Metode analisis kuantitatif & kualitatif
- Timeline realistis

✅ **Implementasi Nyata**:
- Studi kasus real (BRIDA)
- Bukan simulasi
- Data dari pengguna sesungguhnya

✅ **Analisis Komprehensif**:
- Confusion matrix untuk akurasi
- Statistical testing (t-test)
- Thematic analysis untuk kualitatif

---

**SEMANGAT TUGAS AKHIR! 🎓🚀**


