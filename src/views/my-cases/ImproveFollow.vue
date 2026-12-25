<template>
  <div class="page-container">
    <div class="breadcrumb">
      <router-link to="/" class="breadcrumb-item">首页</router-link>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item">我的案件</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">转办改进</span>
    </div>
    <h1 class="page-title">转办改进</h1>

    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>发起人</label>
          <input type="text" v-model="searchForm.initiator" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>创建时间</label>
          <div class="date-inputs">
            <input type="text" v-model="searchForm.startDate" placeholder="开始日期" class="form-input date-input">
            <span class="date-separator">至</span>
            <input type="text" v-model="searchForm.endDate" placeholder="结束日期" class="form-input date-input">
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" @click="handleSearch">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke-width="2"/>
              <path d="M21 21L16.65 16.65" stroke-width="2"/>
            </svg>
            查询
          </button>
          <button class="btn btn-warning" @click="handleReset">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21M3 6H21M3 18H15" stroke-width="2"/>
            </svg>
            重置
          </button>
        </div>
      </div>
    </div>

    <div class="table-container">
      <div class="table-header">
        <div class="table-cell" style="width: 60px;">序号</div>
        <div class="table-cell" style="width: 160px;">转办时间</div>
        <div class="table-cell" style="width: 100px;">发起人</div>
        <div class="table-cell" style="width: 160px;">患者姓名</div>
        <div class="table-cell" style="width: 120px;">患者病号</div>
        <div class="table-cell" style="width: 100px;">附件</div>
        <div class="table-cell" style="width: 160px;">回复剩余有效期</div>
        <div class="table-cell" style="width: 120px;">操作</div>
      </div>
      <div class="table-body">
        <div class="table-row" v-for="(item, index) in pagedData" :key="item.id">
          <div class="table-cell" style="width: 60px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
          <div class="table-cell" style="width: 160px;">{{ item.transferTime }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.initiator }}</div>
          <div class="table-cell" style="width: 160px;">{{ item.patientName }}</div>
          <div class="table-cell" style="width: 120px;">{{ item.patientNo }}</div>
          <div class="table-cell" style="width: 100px;">
            <a href="#" class="download-link" @click.prevent="downloadFile(item)">
              <svg class="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <polyline points="7 10 12 15 17 10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              下载
            </a>
          </div>
          <div class="table-cell" style="width: 160px;">
            <span v-if="item.validity" class="overdue-tag">{{ item.validity }}</span>
          </div>
          <div class="table-cell" style="width: 120px;">
            <router-link :to="`/process-cases/detail/${item.caseNo}`" class="detail-link">
              <svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8-11-8-11-8z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="3" stroke-width="2"/>
              </svg>
              案件详情
            </router-link>
          </div>
        </div>
        <div class="empty-state" v-if="filteredData.length === 0">
          <svg class="empty-icon" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="45" r="25" fill="#f5f5f5" stroke="#e8e8e8" stroke-width="2"/>
            <path d="M60 70L60 95M45 85L60 70L75 85" fill="#f5f5f5" stroke="#e8e8e8" stroke-width="2"/>
          </svg>
          <div class="empty-text">暂无数据</div>
        </div>
      </div>
    </div>

    <div class="pagination">
      <div class="pagination-info">共 {{ filteredData.length }} 条</div>
      <div class="pagination-right">
        <select class="page-size-select" v-model.number="pageSize">
          <option value="10">10条/页</option>
          <option value="20">20条/页</option>
          <option value="50">50条/页</option>
        </select>
        <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">‹</button>
        <button class="page-btn" v-for="page in totalPages" :key="page" :class="{ active: currentPage === page }" @click="currentPage = page">{{ page }}</button>
        <button class="page-btn" :disabled="currentPage >= totalPages" @click="currentPage++">›</button>
        <div class="page-jump">
          前往 <input type="number" class="page-input" v-model.number="jumpPage" @keyup.enter="jumpToPage"> 页
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'

const tableData = ref([
  {
    id: 1,
    caseNo: '0001582320260731001',
    transferTime: '2026-10-19 10:22:46',
    initiator: '付世平',
    patientName: '李闪闪',
    patientNo: '124124213',
    validity: '超时66天13时58分'
  },
  {
    id: 2,
    caseNo: '0001582420260731002',
    transferTime: '2026-10-15 16:41:05',
    initiator: '付世平',
    patientName: '匿名（电话139F015B3）',
    patientNo: 'F015T3',
    validity: ''
  },
  {
    id: 3,
    caseNo: '0001584120260803001',
    transferTime: '2026-10-15 16:39:03',
    initiator: '付世平',
    patientName: '匿名（电话139F015B3）',
    patientNo: 'F015T3',
    validity: ''
  }
])

// 筛选条件（输入态）
const searchForm = reactive({
  initiator: '',
  startDate: '',
  endDate: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  initiator: '',
  startDate: '',
  endDate: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 空条件忽略；发起人模糊匹配；日期比较前 10 位
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.initiator && !String(item.initiator).includes(appliedForm.initiator)) return false
    const createDate = String(item.transferTime || '').slice(0, 10)
    if (appliedForm.startDate && createDate < appliedForm.startDate.slice(0, 10)) return false
    if (appliedForm.endDate && createDate > appliedForm.endDate.slice(0, 10)) return false
    return true
  })
})

const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize.value) || 1)

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

const handleSearch = () => {
  Object.assign(appliedForm, searchForm)
  currentPage.value = 1
}

const handleReset = () => {
  searchForm.initiator = ''
  searchForm.startDate = ''
  searchForm.endDate = ''
  Object.assign(appliedForm, searchForm)
  currentPage.value = 1
}

const jumpToPage = () => {
  if (jumpPage.value >= 1 && jumpPage.value <= totalPages.value) {
    currentPage.value = jumpPage.value
  }
}

const downloadFile = (item) => {
  const blob = new Blob([`案件 ${item.caseNo} 转办改进附件`], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${item.caseNo}-转办改进附件.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.page-container {
  padding: 20px;
  background-color: #f0f2f5;
  min-height: 100%;
}

.breadcrumb {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
}

.breadcrumb-item {
  color: #666;
  text-decoration: none;
}

.breadcrumb-item:hover {
  color: #1890ff;
}

.breadcrumb-item.active {
  color: #333;
}

.breadcrumb-separator {
  margin: 0 8px;
  color: #999;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px 0;
}

.search-form {
  background-color: #fff;
  padding: 16px 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.form-row {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.form-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-item label {
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  font-weight: 500;
  line-height: 32px;
}

.form-input {
  width: 180px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #1890ff;
}

.form-input.date-input {
  width: 140px;
}

.date-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.date-separator {
  color: #999;
  font-size: 13px;
}

.form-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  box-sizing: border-box;
}

.btn-icon {
  width: 14px;
  height: 14px;
}

.btn-primary {
  background-color: #1890ff;
  color: #fff;
}

.btn-primary:hover {
  background-color: #40a9ff;
}

.btn-warning {
  background-color: #fff;
  color: #666;
  border-color: #d9d9d9;
}

.btn-warning:hover {
  color: #1890ff;
  border-color: #1890ff;
}

.table-container {
  background-color: #fff;
  border-radius: 4px;
  overflow-x: auto;
}

.table-header,
.table-row {
  display: flex;
  align-items: center;
  min-width: 980px;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}

.table-header {
  background-color: #fafafa;
  height: 46px;
  font-weight: 600;
  color: #333;
  font-size: 13px;
}

.table-row {
  min-height: 52px;
  font-size: 13px;
  color: #333;
}

.table-row:hover {
  background-color: #fafafa;
}

.table-cell {
  padding: 8px 6px;
  box-sizing: border-box;
  word-break: break-all;
}

.overdue-tag {
  color: #ff4d4f;
  font-size: 12px;
}

.download-link,
.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #1890ff;
  text-decoration: none;
  font-size: 13px;
}

.download-link:hover,
.detail-link:hover {
  text-decoration: underline;
}

.download-icon,
.detail-icon {
  width: 14px;
  height: 14px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-icon {
  width: 100px;
  height: 100px;
}

.empty-text {
  color: #999;
  font-size: 14px;
  margin-top: 8px;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  font-size: 13px;
  color: #666;
}

.pagination-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-size-select {
  height: 28px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 0 6px;
  font-size: 13px;
  color: #666;
  outline: none;
  background: #fff;
}

.page-btn {
  min-width: 28px;
  height: 28px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  color: #666;
  font-size: 13px;
  cursor: pointer;
}

.page-btn.active {
  background: #1890ff;
  border-color: #1890ff;
  color: #fff;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-jump {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 8px;
}

.page-input {
  width: 48px;
  height: 28px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  text-align: center;
  font-size: 13px;
  outline: none;
}
</style>
