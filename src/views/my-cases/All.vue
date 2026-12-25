<template>
  <div class="page-container">
    <div class="breadcrumb">
      <router-link to="/" class="breadcrumb-item">首页</router-link>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item">我的案件</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">所有案件</span>
    </div>
    <h1 class="page-title">所有案件</h1>
    
    <!-- 预警提示框 -->
    <div class="warning-alert" v-if="showWarningAlert && warningList.length > 0">
      <div class="warning-alert-header">
        <div class="warning-title">
          <svg class="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>案件到期预警</span>
          <span class="warning-count">共 {{ warningList.length }} 条待处理案件即将到期</span>
        </div>
        <button class="warning-close" @click="showWarningAlert = false">×</button>
      </div>
      <div class="warning-alert-body">
        <div class="warning-list">
          <div class="warning-item" v-for="item in warningList" :key="item.caseNumber">
            <div class="warning-case-info">
              <span class="warning-case-no">{{ item.caseNumber }}</span>
              <span class="warning-case-submitter">{{ item.patientName }}</span>
              <span class="warning-case-type">{{ item.caseType }}</span>
            </div>
            <div class="warning-case-time">
              <span :class="['warning-time-tag', item.isOverdue ? 'overdue' : '']">
                {{ item.isOverdue ? '即将超期' : item.remainingText }}
              </span>
              <span class="warning-deadline">截止：{{ item.deadlineTime }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="warning-alert-footer">
        <button class="btn btn-warning-dismiss" @click="showWarningAlert = false">取消</button>
      </div>
    </div>

    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>案件编号</label>
          <input type="text" v-model="searchForm.caseNumber" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>患者姓名</label>
          <input type="text" v-model="searchForm.patientName" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>涉及科室</label>
          <select class="form-select" v-model="searchForm.department">
            <option value="">请选择</option>
            <option value="门诊">门诊</option>
            <option value="测试部门一">测试部门一</option>
            <option value="测试部门-门诊">测试部门-门诊</option>
            <option value="测试部门-医疗政...">测试部门-医疗政...</option>
          </select>
        </div>
        <div class="form-item">
          <label>案件状态</label>
          <select class="form-select" v-model="searchForm.caseStatus">
            <option value="">请选择</option>
            <option value="已结案">已结案</option>
            <option value="跟进中">跟进中</option>
            <option value="审批中">审批中</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-item">
          <label>受理时间</label>
          <div class="date-inputs">
            <input type="text" v-model="searchForm.startDate" placeholder="开始日期" class="form-input date-input">
            <span class="date-separator">至</span>
            <input type="text" v-model="searchForm.endDate" placeholder="结束日期" class="form-input date-input">
          </div>
        </div>
        <div class="form-item">
          <label>受理类型</label>
          <select class="form-select" v-model="searchForm.caseType">
            <option value="">请选择</option>
            <option value="表扬">表扬</option>
            <option value="投诉">投诉</option>
          </select>
        </div>
        <div class="form-item">
          <label>科室类型</label>
          <select class="form-select" v-model="searchForm.deptType">
            <option value="">请选择</option>
          </select>
        </div>
        <div class="form-item">
          <label>涉及人员</label>
          <select class="form-select" v-model="searchForm.person">
            <option value="">请选择</option>
          </select>
        </div>
        <div class="form-actions">
          <button class="btn btn-default" @click="handleExport">导出案件</button>
          <button class="btn btn-default" @click="handleImport">导入案件</button>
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
          <button class="btn btn-expand">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <polyline points="6 9 12 15 18 9" stroke-width="2"/>
            </svg>
            展开查询条件
          </button>
        </div>
      </div>
    </div>
    
    <div class="table-container">
      <div class="table-header">
        <div class="table-cell" style="width: 50px;">
          <input type="checkbox" class="table-checkbox">
        </div>
        <div class="table-cell" style="width: 50px;">序号</div>
        <div class="table-cell" style="width: 150px;">案件编号</div>
        <div class="table-cell" style="width: 100px;">患者姓名</div>
        <div class="table-cell" style="width: 100px;">反馈人</div>
        <div class="table-cell" style="width: 100px;">反馈方式</div>
        <div class="table-cell" style="width: 120px;">涉及科室</div>
        <div class="table-cell" style="width: 100px;">受理人</div>
        <div class="table-cell" style="width: 100px;">案件类型</div>
        <div class="table-cell" style="width: 100px;">案件状态</div>
        <div class="table-cell" style="width: 120px;">最新回复时间</div>
        <div class="table-cell" style="width: 120px;">至联系反馈人</div>
        <div class="table-cell" style="width: 120px;">受理时间</div>
        <div class="table-cell" style="width: 120px;">最后更新时间</div>
      </div>
      <div class="table-body">
        <div class="table-row" v-for="(item, index) in pagedData" :key="index">
          <div class="table-cell" style="width: 50px;">
            <input type="checkbox" class="table-checkbox">
          </div>
          <div class="table-cell" style="width: 50px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
          <div class="table-cell" style="width: 150px;">
            <router-link :to="`/process-cases/detail/${item.caseNumber}`" class="case-number case-no-link">{{ item.caseNumber }}</router-link>
          </div>
          <div class="table-cell" style="width: 100px;">{{ item.patientName }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.feedbackPerson }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.feedbackMethod }}</div>
          <div class="table-cell" style="width: 120px;">{{ item.department }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.handler }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.caseType }}</div>
          <div class="table-cell" style="width: 100px;">
            <span class="status-tag" :class="item.statusClass">{{ item.caseStatus }}</span>
          </div>
          <div class="table-cell" style="width: 120px;">
            <span v-if="item.lastReplyTime" class="status-tag reply">{{ item.lastReplyTime }}</span>
          </div>
          <div class="table-cell" style="width: 120px;">{{ item.contactFeedbackTime }}</div>
          <div class="table-cell" style="width: 120px;">{{ item.acceptTime }}</div>
          <div class="table-cell" style="width: 120px;">{{ item.lastUpdateTime }}</div>
        </div>
        <div class="table-empty" v-if="filteredData.length === 0" style="padding: 60px 0; text-align: center; color: #999; font-size: 14px;">暂无数据</div>
      </div>
    </div>
    
    <div class="pagination">
      <div class="pagination-info">共 {{ filteredData.length }} 条</div>
      <div class="pagination-right">
        <select class="page-size-select" v-model.number="pageSize">
          <option value="10">10条/页</option>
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
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'

const showWarningAlert = ref(true)
const warningConfig = ref({
  complaintDeadline: 7,
  autoWarning: true,
  warningTime: 30
})
let warningTimer = null

const warningList = computed(() => {
  const now = new Date()
  const result = []
  for (const item of tableData.value) {
    if (item.statusClass === 'closed') continue
    const acceptDate = new Date(item.acceptTime.replace(/-/g, '/'))
    const deadline = new Date(acceptDate.getTime() + warningConfig.value.complaintDeadline * 24 * 60 * 60 * 1000)
    const warningThreshold = new Date(deadline.getTime() - warningConfig.value.warningTime * 60 * 1000)
    if (now >= warningThreshold) {
      const diffMs = deadline.getTime() - now.getTime()
      const isOverdue = diffMs <= 0
      const remainingMinutes = Math.abs(Math.floor(diffMs / (1000 * 60)))
      let remainingText = ''
      if (isOverdue) {
        const overdueDays = Math.floor(remainingMinutes / (60 * 24))
        const overdueHours = Math.floor((remainingMinutes % (60 * 24)) / 60)
        remainingText = overdueDays > 0 ? `即将超期 ${overdueDays}天${overdueHours}小时` : `即将超期 ${overdueHours}小时`
      } else {
        const days = Math.floor(remainingMinutes / (60 * 24))
        const hours = Math.floor((remainingMinutes % (60 * 24)) / 60)
        const mins = remainingMinutes % 60
        if (days > 0) {
          remainingText = `剩余 ${days}天${hours}小时`
        } else if (hours > 0) {
          remainingText = `剩余 ${hours}小时${mins}分钟`
        } else {
          remainingText = `剩余 ${mins}分钟`
        }
      }
      result.push({
        ...item,
        isOverdue,
        remainingText,
        deadlineTime: deadline.toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      })
    }
  }
  return result.sort((a, b) => {
    const aTime = new Date(a.acceptTime.replace(/-/g, '/')).getTime() + warningConfig.value.complaintDeadline * 24 * 60 * 60 * 1000
    const bTime = new Date(b.acceptTime.replace(/-/g, '/')).getTime() + warningConfig.value.complaintDeadline * 24 * 60 * 60 * 1000
    return aTime - bTime
  })
})

onMounted(() => {
  warningTimer = setInterval(() => {
    showWarningAlert.value = showWarningAlert.value
  }, 60000)
})

onUnmounted(() => {
  if (warningTimer) clearInterval(warningTimer)
})

const tableData = ref([
  {
    caseNumber: '000157420231022001',
    patientName: '张小明',
    feedbackPerson: '刘小红',
    feedbackMethod: '来访',
    department: '测试部门-医疗政...',
    handler: '付世平',
    caseType: '表扬',
    caseStatus: '已结案',
    statusClass: 'closed',
    lastReplyTime: '10-22 15:48',
    contactFeedbackTime: '已回复',
    acceptTime: '2023-10-24 00:00',
    lastUpdateTime: '2026-06-01 01:15:51'
  },
  {
    caseNumber: '000157420231022004',
    patientName: '张小明',
    feedbackPerson: '张晓红',
    feedbackMethod: '来函',
    department: '测试部门-门诊',
    handler: '付世平',
    caseType: '投诉',
    caseStatus: '跟进中',
    statusClass: 'following',
    lastReplyTime: '无新回复',
    contactFeedbackTime: '',
    acceptTime: '2023-10-22 15:45:21',
    lastUpdateTime: '2023-10-22 15:45:21'
  },
  {
    caseNumber: '000157420231022003',
    patientName: '宁溪',
    feedbackPerson: '宁城',
    feedbackMethod: '信访件',
    department: '门诊',
    handler: '付世平',
    caseType: '表扬',
    caseStatus: '已结案',
    statusClass: 'closed',
    lastReplyTime: '无新回复',
    contactFeedbackTime: '',
    acceptTime: '2023-10-22 12:39:59',
    lastUpdateTime: '2023-10-22 13:20:05'
  },
  {
    caseNumber: '000157420231022002',
    patientName: '宁小刀',
    feedbackPerson: '宁宁',
    feedbackMethod: '来电',
    department: '测试部门一',
    handler: '付世平',
    caseType: '表扬',
    caseStatus: '审批中',
    statusClass: 'approving',
    lastReplyTime: '无新回复',
    contactFeedbackTime: '超时952天',
    acceptTime: '2023-10-22 12:37:44',
    lastUpdateTime: '2023-10-22 14:17:15'
  },
  {
    caseNumber: '00015721023102001',
    patientName: '王小明',
    feedbackPerson: '张晓红',
    feedbackMethod: '来访',
    department: '门诊',
    handler: '付世平',
    caseType: '投诉',
    caseStatus: '跟进中',
    statusClass: 'following',
    lastReplyTime: '10-22 12:36',
    contactFeedbackTime: '',
    acceptTime: '2023-10-20 13:10:42',
    lastUpdateTime: '2023-10-22 12:36:20'
  }
])

// 筛选条件（输入态）
const searchForm = reactive({
  caseNumber: '',
  patientName: '',
  department: '',
  caseStatus: '',
  startDate: '',
  endDate: '',
  caseType: '',
  deptType: '',
  person: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  caseNumber: '',
  patientName: '',
  department: '',
  caseStatus: '',
  startDate: '',
  endDate: '',
  caseType: '',
  deptType: '',
  person: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 空条件忽略；文本模糊匹配；下拉精确匹配；日期比较前 10 位
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.caseNumber && !String(item.caseNumber).includes(appliedForm.caseNumber)) return false
    if (appliedForm.patientName && !String(item.patientName).includes(appliedForm.patientName)) return false
    if (appliedForm.department && item.department !== appliedForm.department) return false
    if (appliedForm.caseStatus && item.caseStatus !== appliedForm.caseStatus) return false
    if (appliedForm.caseType && item.caseType !== appliedForm.caseType) return false
    // 科室类型、涉及人员暂无对应数据字段，不做过滤
    const acceptDate = String(item.acceptTime || '').slice(0, 10)
    if (appliedForm.startDate && acceptDate < appliedForm.startDate.slice(0, 10)) return false
    if (appliedForm.endDate && acceptDate > appliedForm.endDate.slice(0, 10)) return false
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

// 导出案件（现有系统按钮）：将当前筛选结果导出为 CSV
const handleExport = () => {
  const headers = ['案件编号', '患者姓名', '反馈人', '反馈方式', '涉及科室', '受理人', '案件类型', '案件状态', '最新回复时间', '至联系反馈人', '受理时间', '最后更新时间']
  const rows = filteredData.value.map(item => [item.caseNumber, item.patientName, item.feedbackPerson, item.feedbackMethod, item.department, item.handler || '', item.caseType, item.caseStatus, item.lastReplyTime, item.contactFeedbackTime, item.acceptTime, item.lastUpdateTime])
  const csv = [headers, ...rows].map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = '所有案件.csv'
  a.click()
  URL.revokeObjectURL(url)
}

// 导入案件（现有系统按钮）：原型演示提示
const handleImport = () => {
  window.alert('请选择需要导入的案件文件（原型演示）')
}

const handleReset = () => {
  searchForm.caseNumber = ''
  searchForm.patientName = ''
  searchForm.department = ''
  searchForm.caseStatus = ''
  searchForm.startDate = ''
  searchForm.endDate = ''
  searchForm.caseType = ''
  searchForm.deptType = ''
  searchForm.person = ''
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
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-row {
  display: flex;
  align-items: center;
  gap: 24px;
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

.form-select {
  width: 180px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  background-color: #fff;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  padding-right: 28px;
  box-sizing: border-box;
}

.form-select:focus {
  border-color: #1890ff;
}

.date-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.date-separator {
  color: #999;
  font-size: 14px;
  line-height: 32px;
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
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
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
  background-color: #faad14;
  color: #fff;
}

.btn-warning:hover {
  background-color: #ffc53d;
}

.btn-expand {
  background-color: #fff;
  color: #1890ff;
  border: 1px solid #1890ff;
}

.btn-expand:hover {
  background-color: #e6f7ff;
}

.btn-default {
  background-color: #fff;
  color: #333;
  border: 1px solid #d9d9d9;
}

.btn-default:hover {
  color: #1890ff;
  border-color: #1890ff;
}

.table-container {
  background-color: #fff;
  border-radius: 4px;
  overflow: hidden;
}

.table-header {
  display: flex;
  background-color: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  padding: 12px 16px;
}

.table-cell {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  text-align: left;
  flex-shrink: 0;
}

.table-checkbox {
  width: 16px;
  height: 16px;
}

.table-body {
  background-color: #fff;
}

.table-row {
  display: flex;
  border-bottom: 1px solid #f0f0f0;
  padding: 12px 16px;
  transition: background-color 0.2s;
}

.table-row:hover {
  background-color: #fafafa;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row .table-cell {
  font-weight: 400;
  color: #666;
  display: flex;
  align-items: center;
  font-size: 14px;
}

.case-number {
  color: #1890ff;
  cursor: pointer;
  text-decoration: none;
}

.case-number:hover {
  text-decoration: underline;
}

.status-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.status-tag.closed {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.status-tag.following {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}

.status-tag.approving {
  background-color: #fff7e6;
  color: #fa8c16;
  border: 1px solid #ffd591;
}

.status-tag.reply {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: #fff;
  margin-top: 20px;
  border-radius: 4px;
}

.pagination-info {
  font-size: 14px;
  color: #666;
}

.pagination-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-size-select {
  height: 32px;
  padding: 0 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  background-color: #fff;
  cursor: pointer;
}

.page-btn {
  min-width: 32px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn:hover:not(:disabled) {
  color: #1890ff;
  border-color: #1890ff;
}

.page-btn.active {
  background-color: #1890ff;
  color: #fff;
  border-color: #1890ff;
}

.page-btn:disabled {
  cursor: not-allowed;
  color: #d9d9d9;
}

.page-jump {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.page-input {
  width: 60px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  text-align: center;
  outline: none;
}

.page-input:focus {
  border-color: #1890ff;
}

.warning-alert {
  background: #fff7e6;
  border: 1px solid #ffd591;
  border-radius: 8px;
  margin-bottom: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(255, 140, 0, 0.15);
}

.warning-alert-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: linear-gradient(135deg, #fff1b8 0%, #fff7e6 100%);
  border-bottom: 1px solid #ffd591;
}

.warning-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: #d46b08;
}

.warning-icon {
  width: 22px;
  height: 22px;
  color: #fa8c16;
}

.warning-count {
  font-size: 13px;
  font-weight: normal;
  color: #ad6800;
  background: rgba(255, 140, 0, 0.1);
  padding: 2px 10px;
  border-radius: 10px;
}

.warning-close {
  width: 28px;
  height: 28px;
  border: none;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  font-size: 18px;
  color: #8c8c8c;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.warning-close:hover {
  background: #ff4d4f;
  color: #fff;
}

.warning-alert-body {
  padding: 16px 20px;
}

.warning-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.warning-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border: 1px solid #ffe7ba;
  border-radius: 6px;
  transition: all 0.2s;
}

.warning-item:hover {
  border-color: #ffbb96;
  box-shadow: 0 2px 6px rgba(255, 140, 0, 0.1);
}

.warning-case-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.warning-case-no {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.warning-case-submitter {
  font-size: 13px;
  color: #666;
  padding: 2px 8px;
  background: #f5f5f5;
  border-radius: 4px;
}

.warning-case-type {
  font-size: 13px;
  color: #fa8c16;
  padding: 2px 8px;
  background: #fff7e6;
  border-radius: 4px;
}

.warning-case-time {
  display: flex;
  align-items: center;
  gap: 12px;
}

.warning-time-tag {
  font-size: 13px;
  font-weight: 600;
  color: #fa8c16;
  padding: 4px 12px;
  background: #fff7e6;
  border-radius: 12px;
}

.warning-time-tag.overdue {
  color: #fff;
  background: #fa8c16;
}

.warning-deadline {
  font-size: 12px;
  color: #999;
}

.warning-alert-footer {
  display: flex;
  justify-content: flex-end;
  padding: 12px 20px;
  background: #fffbe6;
  border-top: 1px solid #ffd591;
}

.btn-warning-dismiss {
  background: #fff;
  color: #8c8c8c;
  border: 1px solid #d9d9d9;
}

.btn-warning-dismiss:hover {
  color: #fa8c16;
  border-color: #fa8c16;
}
</style>
