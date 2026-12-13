<template>
  <div class="page-container">
    <div class="breadcrumb">
      <div class="breadcrumb-arrow" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="#999" xmlns="http://www.w3.org/2000/svg">
          <polyline points="15 18 9 12 15 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="breadcrumb-item">系统权限</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">用户管理</span>
    </div>
    
    <div class="page-header">
      <h1 class="page-title">用户管理</h1>
      <div class="header-actions">
        <button class="btn btn-primary" @click="handleSearch">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="8" stroke-width="2"/>
            <path d="M21 21L16.65 16.65" stroke-width="2"/>
          </svg>
          查询
        </button>
        <button class="btn btn-success">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          新增
        </button>
      </div>
    </div>
    
    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>用户名</label>
          <input type="text" class="form-input" style="width: 250px;" v-model="searchForm.username"/>
        </div>
      </div>
    </div>
    
    <div class="table-section">
      <div class="table-container">
      <div class="table-wrapper">
        <div class="table-header">
          <div class="table-cell" style="width: 80px;">序号</div>
          <div class="table-cell" style="width: 150px;">用户名</div>
          <div class="table-cell" style="width: 180px;">手机号</div>
          <div class="table-cell" style="width: 300px;">角色</div>
          <div class="table-cell" style="width: 120px;">状态</div>
          <div class="table-cell" style="width: 200px;">创建时间</div>
          <div class="table-cell" style="width: 180px;">操作</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="(item, index) in pagedData" :key="index">
            <div class="table-cell" style="width: 80px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.username }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.phone }}</div>
            <div class="table-cell" style="width: 300px;">
              <span class="role-tag" v-for="role in item.roles" :key="role">{{ role }}</span>
            </div>
            <div class="table-cell" style="width: 120px;"><span class="status-active">{{ item.status }}</span></div>
            <div class="table-cell" style="width: 200px;">{{ item.createTime }}</div>
            <div class="table-cell" style="width: 180px;">
              <a href="#" class="action-link edit">编辑</a>
              <a href="#" class="action-link delete">删除</a>
            </div>
          </div>
          <div class="empty-state" v-if="filteredData.length === 0">
            <div class="empty-text">暂无数据</div>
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
  username: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  username: ''
})

// 用户数据
const tableData = ref([
  {
    username: 'admin',
    phone: '18875150647',
    roles: ['管理员'],
    status: '正常',
    createTime: '2019-11-28 09:54:43'
  },
  {
    username: 'PRO_ADMIN',
    phone: '18875150647',
    roles: ['PRO员工', '管理员', 'PRO管理员'],
    status: '正常',
    createTime: '2020-05-15 23:57:15'
  },
  {
    username: 'TCE005',
    phone: '18875150647',
    roles: ['PRO管理员'],
    status: '正常',
    createTime: '2023-05-05 21:11:54'
  },
  {
    username: '15801007760',
    phone: '15801007760',
    roles: ['PRO员工', '普通科室员工', 'PRO管理员'],
    status: '正常',
    createTime: '2023-06-29 21:38:16'
  },
  {
    username: '15801007761',
    phone: '15801007761',
    roles: ['PRO员工', '普通科室员工', 'PRO管理员'],
    status: '正常',
    createTime: '2023-06-29 21:40:16'
  },
  {
    username: '15801007762',
    phone: '15801007762',
    roles: ['PRO员工', '普通科室员工', 'PRO管理员'],
    status: '正常',
    createTime: '2023-06-29 21:42:31'
  },
  {
    username: 'TEST1',
    phone: '18875263245',
    roles: ['科室主任'],
    status: '正常',
    createTime: '2023-10-21 17:47:17'
  }
])

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 过滤后的数据
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.username && !item.username.includes(appliedForm.username)) return false
    return true
  })
})

const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize.value) || 1)

// 当前页数据
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

const handleSearch = () => {
  Object.assign(appliedForm, searchForm)
  currentPage.value = 1
}

const handleReset = () => {
  searchForm.username = ''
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

.btn-success {
  background-color: #10b981;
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-text {
  font-size: 14px;
  color: #999;
}

.role-tag {
  display: inline-block;
  padding: 4px 12px;
  margin: 2px 4px;
  background-color: #e6f7ff;
  border: 1px solid #91caff;
  border-radius: 4px;
  color: #1890ff;
  font-size: 12px;
}

.status-active {
  color: #52c41a;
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