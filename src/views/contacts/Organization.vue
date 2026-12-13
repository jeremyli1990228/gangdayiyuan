<template>
  <div class="page-container">
    <div class="breadcrumb">
      <div class="breadcrumb-arrow" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="#999" xmlns="http://www.w3.org/2000/svg">
          <polyline points="15 18 9 12 15 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="breadcrumb-item">通讯录</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">组织关系</span>
    </div>
    
    <div class="page-header">
      <h1 class="page-title">组织关系</h1>
      <div class="header-actions">
        <button class="btn btn-primary" @click="handleSearch">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="8" stroke-width="2"/>
            <path d="M21 21L16.65 16.65" stroke-width="2"/>
          </svg>
          查询
        </button>
        <button class="btn btn-warning" @click="handleReset">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 0 0 1 1h3m10-11l2 2m-2-2v10a1 1 0 0 1-1 1h-3m-6 0a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1m-6 0h6" stroke-width="2"/>
          </svg>
          重置
        </button>
        <button class="btn btn-primary">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          新增部门
        </button>
      </div>
    </div>
    
    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>部门名</label>
          <input type="text" v-model="searchForm.deptName" placeholder="请输入部门名关键词" class="form-input"/>
        </div>
        <div class="form-item">
          <label>上级部门</label>
          <select class="form-select" v-model="searchForm.parentDept">
            <option value="">请选择上级部门</option>
            <option value="服务测试">服务测试</option>
            <option value="医疗关系部">医疗关系部</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="table-section">
      <div class="table-container">
        <div class="table-header">
          <div class="table-cell" style="width: 80px;">序号</div>
          <div class="table-cell" style="width: 150px;">部门名称</div>
          <div class="table-cell" style="width: 150px;">上级部门</div>
          <div class="table-cell" style="width: 120px;">部门人数</div>
          <div class="table-cell" style="width: 150px;">操作</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="(item, index) in pagedData" :key="item.deptName + index">
            <div class="table-cell" style="width: 80px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.deptName }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.parentDept }}</div>
            <div class="table-cell" style="width: 120px;">{{ item.memberCount }}</div>
            <div class="table-cell" style="width: 150px;">
              <a href="#" class="action-link">编辑</a>
              <span class="action-divider">|</span>
              <a href="#" class="action-link delete">删除</a>
            </div>
          </div>
          <div class="empty-state" v-if="pagedData.length === 0">
            <span class="empty-text">暂无数据</span>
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
import { ref, computed, reactive } from 'vue'

const goBack = () => {
  window.history.back()
}

const searchForm = reactive({
  deptName: '',
  parentDept: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  deptName: '',
  parentDept: ''
})

const tableData = ref([
  { deptName: '服务测试', parentDept: '', memberCount: 1 },
  { deptName: '测试部门一', parentDept: '服务测试', memberCount: 1 },
  { deptName: '门诊', parentDept: '服务测试', memberCount: 0 },
  { deptName: '医疗关系部', parentDept: '', memberCount: 1 },
  { deptName: '医疗改善部', parentDept: '医疗关系部', memberCount: 1 }
])

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 筛选：空条件忽略，文本模糊匹配，下拉精确匹配
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.deptName && !item.deptName.includes(appliedForm.deptName)) return false
    if (appliedForm.parentDept && item.parentDept !== appliedForm.parentDept) return false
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
  searchForm.deptName = ''
  searchForm.parentDept = ''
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

.btn-warning {
  background-color: #faad14;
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

.table-section {
  background-color: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.table-container {
  border: 1px solid #f0f0f0;
  border-radius: 4px;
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

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-text {
  font-size: 14px;
  color: #999;
}

.action-link {
  color: #1890ff;
  font-size: 14px;
  text-decoration: none;
}

.action-link.delete {
  color: #ff4d4f;
}

.action-divider {
  margin: 0 8px;
  color: #d9d9d9;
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
