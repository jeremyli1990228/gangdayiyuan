/**
 * 处理案件本地存储：新增/编辑的案件保存在 localStorage，供列表与详情回读
 */

const STORAGE_KEY = 'process_cases_store_v1'

// 格式化为 yyyy-MM-dd HH:mm:ss
export const formatDateTime = (date = new Date()) => {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

const readMap = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch (e) {
    return {}
  }
}

const writeMap = (map) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch (e) {
    // 存储异常时忽略，避免阻塞页面流程
  }
}

// 全部已保存的案件（按创建时间倒序）
export const getAllCases = () => {
  const list = Object.values(readMap())
  return list.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
}

// 按案件编号读取
export const getCase = (caseNo) => {
  if (!caseNo) return null
  return readMap()[caseNo] || null
}

// 保存（新增或覆盖），自动补充创建/更新时间
export const saveCase = (caseData) => {
  const map = readMap()
  const now = formatDateTime()
  const existing = map[caseData.caseNo] || {}
  const record = {
    ...existing,
    ...caseData,
    createdAt: existing.createdAt || caseData.createdAt || now,
    updatedAt: now
  }
  map[record.caseNo] = record
  writeMap(map)
  return record
}

// 生成案件编号（与原型编号同构：7 位前缀 + 8 位日期 + 3 位序号，共 18 位）
export const generateCaseNo = () => {
  const d = new Date()
  const pad = (n, len = 2) => String(n).padStart(len, '0')
  const datePart = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
  const map = readMap()
  let seq = (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) % 1000
  let caseNo = `0001582${datePart}${pad(seq, 3)}`
  while (map[caseNo]) {
    seq = (seq + 1) % 1000
    caseNo = `0001582${datePart}${pad(seq, 3)}`
  }
  return caseNo
}
