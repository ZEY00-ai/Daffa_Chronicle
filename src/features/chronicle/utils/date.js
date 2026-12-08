// Batas akhir mengikuti tanggal di perangkat pengunjung
const today = new Date()

export const BIRTH = { year: 2006, month: 4 }
export const END = { year: today.getFullYear(), month: today.getMonth() + 1 }

export const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

// contoh: (2006, 4) -> "2006-04"
export const monthKey = (year, month) => `${year}-${String(month).padStart(2, '0')}`

export function formatAge(year, month) {
  const total = (year - BIRTH.year) * 12 + (month - BIRTH.month)
  return `${Math.floor(total / 12)} thn ${total % 12} bln`
}

export function listMonths() {
  const total = (END.year - BIRTH.year) * 12 + (END.month - BIRTH.month) + 1

  return Array.from({ length: total }, (_, i) => {
    const index = BIRTH.month - 1 + i
    return { year: BIRTH.year + Math.floor(index / 12), month: (index % 12) + 1 }
  })
}