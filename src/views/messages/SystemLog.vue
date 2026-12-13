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
      <span class="breadcrumb-item active">系统日志</span>
    </div>
    
    <div class="page-header">
      <h1 class="page-title">系统日志</h1>
      <div class="header-actions">
        <button class="btn btn-primary" @click="handleSearch">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="8" stroke-width="2"/>
            <path d="M21 21L16.65 16.65" stroke-width="2"/>
          </svg>
          查询
        </button>
        <button class="btn" style="background-color: #faad14; color: #fff;" @click="handleReset">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 6h5M5 6h5M5 12h14M5 18h14M14 2v4M10 6v4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          重置
        </button>
      </div>
    </div>
    
    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>案件编号</label>
          <input type="text" v-model="searchForm.caseNo" placeholder="案件编号" class="form-input" style="width: 220px;"/>
        </div>
        <div class="form-item">
          <label>操作类型</label>
          <select class="form-select" v-model="searchForm.opType" style="width: 200px;">
            <option value="">请选择</option>
            <option value="案件完结申请">案件完结申请</option>
            <option value="案件完结审批">案件完结审批</option>
            <option value="联系客户">联系客户</option>
            <option value="录入案件信息">录入案件信息</option>
            <option value="编辑案件">编辑案件</option>
          </select>
        </div>
        <div class="form-item">
          <label>操作人</label>
          <input type="text" v-model="searchForm.operator" placeholder="操作人" class="form-input" style="width: 220px;"/>
        </div>
        <div class="form-item">
          <label>创建时间</label>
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
          <div class="table-cell" style="width: 200px;">案件编号</div>
          <div class="table-cell" style="width: 200px;">操作类型</div>
          <div class="table-cell" style="width: 150px;">操作人</div>
          <div class="table-cell" style="width: 180px;">操作人科室</div>
          <div class="table-cell" style="width: 150px;">受理人</div>
          <div class="table-cell" style="width: 180px;">受理人科室</div>
          <div class="table-cell" style="width: 180px;">创建时间</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="(item, index) in pagedData" :key="index">
            <div class="table-cell" style="width: 80px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
            <div class="table-cell" style="width: 200px;"><span style="color: #1890ff; cursor: pointer;">{{ item.caseNo }}</span></div>
            <div class="table-cell" style="width: 200px;">{{ item.opType }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.operator }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.operatorDept }}</div>
            <div class="table-cell" style="width: 150px;">{{ item.assignee }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.assigneeDept }}</div>
            <div class="table-cell" style="width: 180px;">{{ item.createTime }}</div>
          </div>
          <div class="empty-state" v-if="pagedData.length === 0">
            <span class="empty-text">暂无数据</span>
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
  caseNo: '',
  opType: '',
  operator: '',
  startDate: '',
  endDate: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  caseNo: '',
  opType: '',
  operator: '',
  startDate: '',
  endDate: ''
})

// 系统日志数据
const tableData = ref([
  {
    caseNo: '000157412023102001',
    opType: '案件完结申请',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2023-10-22 15:52:38'
  },
  {
    caseNo: '000157412023102001',
    opType: '案件完结审批',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '',
    assigneeDept: '',
    createTime: '2026-06-01 01:15:51'
  },
  {
    caseNo: '000157412023102001',
    opType: '联系客户',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-06-01 01:12:37'
  },
  {
    caseNo: '000157412023102001',
    opType: '录入案件信息',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-05-31 03:56:53'
  },
  {
    caseNo: '000157412023102001',
    opType: '编辑案件',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 04:52:37'
  },
  {
    caseNo: '000157412023102001',
    opType: '录入案件信息',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 03:11:34'
  },
  {
    caseNo: '000157412023102001',
    opType: '编辑案件',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 03:11:11'
  },
  {
    caseNo: '000157412023102001',
    opType: '录入案件信息',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 03:10:42'
  },
  {
    caseNo: '000157412023102001',
    opType: '编辑案件',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 03:09:30'
  },
  {
    caseNo: '000157412023102001',
    opType: '录入案件信息',
    operator: '付世平',
    operatorDept: '测试部门一',
    assignee: '付世平',
    assigneeDept: '测试部门一',
    createTime: '2026-03-02 03:06:18'
  }
])

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 筛选：空条件忽略，文本模糊匹配，下拉精确匹配，时间按日期前缀比较
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.caseNo && !item.caseNo.includes(appliedForm.caseNo)) return false
    if (appliedForm.opType && item.opType !== appliedForm.opType) return false
    if (appliedForm.operator && !item.operator.includes(appliedForm.operator)) return false
    const date = item.createTime.slice(0, 10)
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
  searchForm.caseNo = ''
  searchForm.opType = ''
  searchForm.operator = ''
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
  min-width: 1300px;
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