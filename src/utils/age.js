/**
 * 年龄工具：以「月龄 ageMonths」为唯一真值，兼容历史的「整数岁 age」
 * 3岁8个月 = 44 月；0岁8个月 = 8 月
 */

// 年龄分布分桶：左闭右开 [min, max)，避免边界重叠（18 岁只落在 18-30岁，17岁11个月落在 0-17岁）
export const AGE_BUCKETS = [
  { label: '0-17岁', min: 0, max: 18 },
  { label: '18-30岁', min: 18, max: 31 },
  { label: '31-50岁', min: 31, max: 51 },
  { label: '51-64岁', min: 51, max: 65 },
  { label: '65岁以上', min: 65, max: Infinity }
]

// 未知年龄（未提供/空值/非法值）单独成桶
export const UNKNOWN_AGE_LABEL = '未知'

// 岁 + 月 → 月龄；非法或 0 岁 0 个月返回 null
export const toMonths = (years, months = 0) => {
  const y = Number(years)
  const m = Number(months) || 0
  if (!Number.isInteger(y) || y < 0 || y > 150) return null
  if (!Number.isInteger(m) || m < 0 || m > 11) return null
  const total = y * 12 + m
  return total > 0 ? total : null
}

// 月龄 → { years, months }；空值/非法返回 null
export const splitMonths = (ageMonths) => {
  if (ageMonths === null || ageMonths === undefined || ageMonths === '') return null
  const total = Number(ageMonths)
  if (!Number.isFinite(total) || total <= 0) return null
  return { years: Math.floor(total / 12), months: total % 12 }
}

// 从数据对象取月龄：优先 ageMonths，兼容历史 age（整数岁）
export const toAgeMonths = (item) => {
  if (!item) return null
  if (item.ageMonths !== undefined && item.ageMonths !== null && item.ageMonths !== '') {
    const n = Number(item.ageMonths)
    return Number.isFinite(n) && n > 0 ? n : null
  }
  if (item.age !== undefined && item.age !== null && item.age !== '') {
    const y = Number(item.age)
    return Number.isFinite(y) && y > 0 ? y * 12 : null
  }
  return null
}

// 展示：8个月 / 3岁 / 3岁8个月；空值返回 unknownText
export const formatAge = (ageMonths, unknownText = '未提供') => {
  const parts = splitMonths(ageMonths)
  if (!parts) return unknownText
  const { years, months } = parts
  if (years <= 0) return `${months}个月`
  return months === 0 ? `${years}岁` : `${years}岁${months}个月`
}

// 统计分桶：按完整岁归桶（向下取整），空值/非法归「未知」
export const getAgeBucket = (ageMonths) => {
  const parts = splitMonths(ageMonths)
  if (!parts) return UNKNOWN_AGE_LABEL
  const bucket = AGE_BUCKETS.find(b => parts.years >= b.min && parts.years < b.max)
  return bucket ? bucket.label : UNKNOWN_AGE_LABEL
}

// 筛选区间（整数岁）：下限含当岁，上限含整岁（如 3~5 岁包含 3岁8个月、5岁11个月）
export const matchAgeRange = (ageMonths, minYears, maxYears) => {
  const hasMin = minYears !== '' && minYears !== null && minYears !== undefined
  const hasMax = maxYears !== '' && maxYears !== null && maxYears !== undefined
  if (!hasMin && !hasMax) return true
  const parts = splitMonths(ageMonths)
  if (!parts) return false
  const total = parts.years * 12 + parts.months
  if (hasMin && total < Number(minYears) * 12) return false
  if (hasMax && total >= (Number(maxYears) + 1) * 12) return false
  return true
}
