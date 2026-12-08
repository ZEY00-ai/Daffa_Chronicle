// Pergantian jenjang diasumsikan bulan Juli. Ubah "start" kalau berbeda.
export const PHASES = [
  { start: '2006-04', name: 'Masa Balita', category: 'life', summary: 'Tahun-tahun awal bersama keluarga.' },
  { start: '2011-07', name: 'TK Aisyiyah BA Pakan Sinayan', category: 'education', summary: 'Masa taman kanak-kanak.' },
  { start: '2012-07', name: 'SDN 18 Koto Tangah', category: 'education', summary: 'Masa sekolah dasar.' },
  { start: '2018-07', name: 'SMPN 1 Tilatang Kamang', category: 'education', summary: 'Masa sekolah menengah pertama.' },
  { start: '2021-07', name: 'SMAN 1 Kamang Magek', category: 'education', summary: 'Masa sekolah menengah atas.' },
  {
    start: '2024-07',
    name: 'D3 Sistem Informasi, Politeknik Negeri Padang (PSDKU Tanah Datar)',
    category: 'education',
    summary: 'Masa kuliah dan mulai membangun proyek web.',
    projects: [
      'SIG Pemetaan Sekolah Kabupaten Tanah Datar', 'OMDb Web App', 'KostHub',
      'UMKM.in', 'StaffSync', 'Ko Nyo Ha', 'Locker Rental',
    ],
  },
]

export const ERAS = [
  { start: '2006-04', name: 'Era SMS & Warnet', context: 'Ponsel fitur, SMS, dan warnet masih jadi andalan.' },
  { start: '2010-01', name: 'Awal Smartphone', context: 'Smartphone dan media sosial mulai meluas.' },
  { start: '2014-01', name: 'Era Aplikasi', context: '4G, ojek online, dan layanan berbasis aplikasi tumbuh.' },
  { start: '2017-01', name: 'Era Digital Harian', context: 'Dompet digital dan video pendek jadi kebiasaan.' },
  { start: '2020-01', name: 'Era Pandemi', context: 'COVID-19 membuat belajar dan bekerja pindah ke daring.' },
  { start: '2022-01', name: 'Era AI Generatif', context: 'AI generatif mulai dipakai dalam belajar dan ngoding.' },
]

export const MILESTONES = {
  '2006-04': { title: 'Kelahiran', summary: 'Awal dari seluruh cerita.', category: 'life' },
  '2011-07': { title: 'Masuk TK', category: 'education' },
  '2012-07': { title: 'Masuk SD', category: 'education' },
  '2018-07': { title: 'Masuk SMP', category: 'education' },
  '2021-07': { title: 'Masuk SMA', category: 'education' },
  '2024-07': { title: 'Mulai Kuliah D3', category: 'education' },
  '2026-12': { title: 'Persiapan Magang', summary: 'Bersiap magang Februari–Mei 2027.', category: 'builder' },
}