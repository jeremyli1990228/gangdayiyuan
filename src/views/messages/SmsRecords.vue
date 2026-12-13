<template>
  <div class="page-container">
    <div class="breadcrumb">
      <div class="breadcrumb-arrow" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="#999" xmlns="http://www.w3.org/2000/svg">
          <polyline points="15 18 9 12 15 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="breadcrumb-item">消息</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">短信记录</span>
    </div>
    
    <div class="page-header">
      <h1 class="page-title">短信记录</h1>
      <div class="header-actions">
        <button class="btn btn-primary" @click="handleSearch">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="8" stroke-width="2"/>
            <path d="M21 21L16.65 16.65" stroke-width="2"/>
          </svg>
          查询
        </button>
      </div>
    </div>
    
    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>模板名称</label>
          <input type="text" v-model="searchForm.templateName" placeholder="模板名称" class="form-input" style="width: 220px;"/>
        </div>
        <div class="form-item">
          <label>手机号码</label>
          <input type="text" v-model="searchForm.phone" placeholder="手机号码" class="form-input" style="width: 220px;"/>
        </div>
        <div class="form-item">
          <label>业务类型</label>
          <select class="form-select" v-model="searchForm.bizType" style="width: 180px;">
            <option value="">请选择</option>
            <option v-for="opt in bizTypeOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
        <div class="form-item">
          <label>涉及科室</label>
          <input type="text" v-model="searchForm.deptName" placeholder="涉及科室名" class="form-input" style="width: 220px;"/>
        </div>
      </div>
      <div class="form-row" style="margin-top: 16px;">
        <div class="form-item">
          <label>科室类型</label>
          <input type="text" v-model="searchForm.deptType" placeholder="科室类型" class="form-input" style="width: 220px;"/>
        </div>
        <div class="form-item">
          <label>发送状态</label>
          <select class="form-select" v-model="searchForm.status" style="width: 180px;">
            <option value="">请选择</option>
            <option v-for="opt in statusOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
        <div class="form-item">
          <label>发送时间</label>
          <input type="date" v-model="searchForm.startDate" placeholder="开始日期" class="form-input" style="width: 180px;"/>
          <span class="form-separator">至</span>
          <input type="date" v-model="searchForm.endDate" placeholder="结束日期" class="form-input" style="width: 180px;"/>
        </div>
      </div>
    </div>
    
    <div class="table-section">
      <div class="table-container">
      <div class="table-wrapper">
        <div class="table-header">
          <div class="table-cell" style="width: 80px;">序号</div>
          <div class="table-cell" style="width: 180px;">模板名称</div>
          <div class="table-cell" style="width: 150px;">业务类型</div>
          <div class="table-cell" style="width: 150px;">发送电话号码</div>
          <div class="table-cell" style="width: 220px;">发送内容</div>
          <div class="table-cell" style="width: 180px;">发送时间</div>
          <div class="table-cell" style="width: 120px;">发送状态</div>
          <div class="table-cell" style="width: 100px;">操作</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="(item, index) in pagedData" :key="index">
            <div class="table-cell" style="width: 80px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.templateName }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.bizType }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.phone }}</div>
            <div class="table-cell" style="width: 220px;">{{ item.content }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.sendTime }}</div>
            <div class="table-cell" style="width: 120px;">{{ item.status }}</div>
            <div class="table-cell" style="width: 100px;"></div>
          </div>
          <div class="empty-state" v-if="pagedData.length === 0">
            <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="#d9d9d9" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 7h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" stroke-width="1.5"/>
              <path d="M16 5V4a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" stroke-width="1.5"/>
            </svg>
            <p class="empty-text">暂无数据</p>
          </div>
        </div>
      </div>
    </div>
      
      <div class="pagination">
        <div class="pagination-info">共 {{ filteredData.length }} 条</div>
        <select class="pagination-select" v-model.number="pageSize">
          <option value="10">10条/页</option>
          <option value="20">20条/页</option>
          <option value="50">50条/页</option>
        </select>
        <div class="pagination-buttons">
          <button class="pagination-btn" :disabled="currentPage === 1" @click="currentPage--">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <polyline points="15 18 9 12 15 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="pagination-btn" v-for="page in totalPages" :key="page" :class="{ active: page === currentPage }" @click="currentPage = page">{{ page }}</button>
          <button class="pagination-btn" :disabled="currentPage >= totalPages" @click="currentPage++">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <polyline points="9 18 15 12 9 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="pagination-jump">
          前往
          <input type="text" class="jump-input" v-model.number="jumpPage" @keyup.enter="jumpToPage"/>
          页
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const goBack = () => {
  window.history.back()
}

// 筛选条件
const searchForm = reactive({
  templateName: '',
  phone: '',
  bizType: '',
  deptName: '',
  deptType: '',
  status: '',
  startDate: '',
  endDate: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  templateName: '',
  phone: '',
  bizType: '',
  deptName: '',
  deptType: '',
  status: '',
  startDate: '',
  endDate: ''
})

// 短信发送记录（当前无记录数据）
const tableData = ref([])

// 下拉选项：取数据去重值
const bizTypeOptions = computed(() => [...new Set(tableData.value.map(item => item.bizType).filter(Boolean))])
const statusOptions = computed(() => [...new Set(tableData.value.map(item => item.status).filter(Boolean))])

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 筛选：空条件忽略，文本模糊匹配，下拉精确匹配，时间按日期前缀比较
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.templateName && !item.templateName.includes(appliedForm.templateName)) return false
    if (appliedForm.phone && !item.phone.includes(appliedForm.phone)) return false
    if (appliedForm.bizType && item.bizType !== appliedForm.bizType) return false
    if (appliedForm.status && item.status !== appliedForm.status) return false
    const date = item.sendTime.slice(0, 10)
    if (appliedForm.startDate && date < appliedForm.startDate) return false
    if (appliedForm.endDate && date > appliedForm.endDate) return false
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
  searchForm.templateName = ''
  searchForm.phone = ''
  searchForm.bizType = ''
  searchForm.deptName = ''
  searchForm.deptType = ''
  searchForm.status = ''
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
</script>

<style scoped>
.page-container {
  padding: 24px;
  background-color: #f0f2f5;
  min-height: 100%;
}

.breadcrumb {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  font-size: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.breadcrumb-arrow {
  width: 32px;
  height: 32px;
  background-color: #e6f7ff;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  cursor: pointer;
}

.breadcrumb-arrow svg {
  width: 16px;
  height: 16px;
}

.breadcrumb-item {
  color: #333;
  text-decoration: none;
  font-size: 14px;
}

.breadcrumb-item.active {
  color: #666;
}

.breadcrumb-separator {
  margin: 0 8px;
  color: #999;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.btn-icon {
  width: 14px;
  height: 14px;
}

.btn-primary {
  background-color: #1890ff;
  color: #fff;
}

.search-form {
  background-color: #fff;
  padding: 16px 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.form-row {
  display: flex;
  gap: 40px;
}

.form-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.form-item label {
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  font-weight: 500;
}

.form-input {
  width: 250px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
}

.form-select {
  width: 200px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  background-color: #fff;
  cursor: pointer;
}

.form-separator {
  color: #333;
  font-size: 14px;
  margin: 0 8px;
}

.table-section {
  background-color: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.table-container {
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  overflow-x: auto;
}

.table-wrapper {
  min-width: 1200px;
}

.table-header {
  display: flex;
  background-color: #fafafa;
  padding: 12px 16px;
}

.table-cell {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  text-align: left;
  flex-shrink: 0;
}

.table-body {
  padding: 0;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.table-row {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row .table-cell {
  font-weight: normal;
}

.action-link {
  color: #1890ff;
  font-size: 14px;
  text-decoration: none;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.pagination-info {
  font-size: 14px;
  color: #666;
}

.pagination-select {
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: #fff;
  font-size: 14px;
}

.pagination-buttons {
  display: flex;
  gap: 8px;
}

.pagination-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: #fff;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-btn:hover:not(:disabled) {
  border-color: #1890ff;
  color: #1890ff;
}

.pagination-btn.active {
  background-color: #1890ff;
  border-color: #1890ff;
  color: #fff;
}

.pagination-btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.pagination-btn svg {
  width: 14px;
  height: 14px;
}

.pagination-jump {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.jump-input {
  width: 56px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  text-align: center;
  font-size: 14px;
}
</style>