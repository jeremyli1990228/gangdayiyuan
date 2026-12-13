<template>
  <div class="page-container">
    <div class="breadcrumb">
      <div class="breadcrumb-arrow" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="#999" xmlns="http://www.w3.org/2000/svg">
          <polyline points="15 18 9 12 15 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="breadcrumb-item">设置</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">个人词库</span>
    </div>
    
    <div class="page-header">
      <h1 class="page-title">个人词库</h1>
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
            <path d="M3 12H21M3 6H21M3 18H15" stroke-width="2"/>
          </svg>
          重置
        </button>
        <button class="btn btn-primary">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          新增常用语
        </button>
      </div>
    </div>
    
    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>常用语标签</label>
          <select class="form-select" style="width: 220px;" v-model="searchForm.tag">
            <option value="">请选择</option>
            <option v-for="tag in tagOptions" :key="tag" :value="tag">{{ tag }}</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="table-section">
      <div class="table-container">
      <div class="table-wrapper">
        <div class="table-header">
          <div class="table-cell" style="width: 80px;">序号</div>
          <div class="table-cell" style="width: 150px;">标签</div>
          <div class="table-cell" style="width: 400px;">内容</div>
          <div class="table-cell" style="width: 200px;">更新时间</div>
          <div class="table-cell" style="width: 100px;">操作</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="(item, index) in pagedData" :key="index">
            <div class="table-cell" style="width: 80px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.tag }}</div>
            <div class="table-cell" style="width: 400px;">{{ item.content }}</div>
            <div class="table-cell" style="width: 200px;">{{ item.updateTime }}</div>
            <div class="table-cell" style="width: 100px;">
              <a href="#" class="action-link edit">编辑</a>
              <a href="#" class="action-link delete">删除</a>
            </div>
          </div>
          <div class="empty-row" v-if="filteredData.length === 0">暂无数据</div>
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
          <button
            v-for="page in totalPages"
            :key="page"
            class="pagination-btn"
            :class="{ active: page === currentPage }"
            @click="currentPage = page"
          >{{ page }}</button>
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

// 筛选条件
const searchForm = reactive({
  tag: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  tag: ''
})

// 词库列表数据
const tableData = ref([
  { tag: '原因', content: '停车位不够', updateTime: '2023-10-20 12:45:40' },
  { tag: '诉求', content: '增加停车位', updateTime: '2023-10-20 13:04:11' },
  { tag: '原因', content: '排队等候时间较长', updateTime: '2023-10-22 11:59:23' },
  { tag: '诉求', content: '希望添加更多服务窗口', updateTime: '2023-10-22 11:59:45' },
  { tag: '诉求', content: '车场', updateTime: '2023-10-22 15:41:27' }
])

// 标签下拉选项（取列表中已有标签）
const tagOptions = computed(() => [...new Set(tableData.value.map(item => item.tag))])

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.tag && item.tag !== appliedForm.tag) return false
    return true
  })
})

const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize.value) || 1)

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

// 查询
const handleSearch = () => {
  Object.assign(appliedForm, searchForm)
  currentPage.value = 1
}

// 重置筛选条件
const handleReset = () => {
  searchForm.tag = ''
  Object.assign(appliedForm, searchForm)
  currentPage.value = 1
}

// 跳转页码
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

.btn-warning:hover {
  background-color: #ffc53d;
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
  overflow-x: auto;
}

.table-wrapper {
  min-width: 900px;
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

.empty-row {
  padding: 40px 0;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.action-link {
  font-size: 14px;
  text-decoration: none;
  margin-right: 16px;
}

.action-link.edit {
  color: #1890ff;
}

.action-link.delete {
  color: #f5222d;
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