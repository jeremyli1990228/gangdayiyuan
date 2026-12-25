<template>
  <div class="page-container">
    <div class="breadcrumb">
      <router-link to="/" class="breadcrumb-item">首页</router-link>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item">我的案件</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">我跟进的</span>
    </div>
    <h1 class="page-title">我跟进的</h1>

    <!-- 案件预警提醒（现有系统顶部提示条） -->
    <div class="warning-banner" v-if="showWarning">
      <div class="warning-header">
        <span class="warning-title">案件预警提醒</span>
        <span class="warning-stat danger">超期 6 条</span>
        <span class="warning-stat warning">临期 0 条</span>
        <div class="warning-actions">
          <button class="link-btn" @click="refreshWarning">刷新</button>
          <button class="link-btn" @click="showWarning = false">收起</button>
        </div>
      </div>
      <div class="warning-list" v-if="warningExpanded">
        <div class="warning-item" v-for="(w, i) in warningList" :key="i">
          <span class="warning-tag">超期</span>
          <span class="warning-case">{{ w.caseNo }}</span>
          <span class="warning-desc">{{ w.desc }}</span>
          <span class="warning-time">已超期{{ w.hours }} · {{ w.deadline }}</span>
        </div>
      </div>
    </div>
    <div class="warning-collapsed" v-else>
      <button class="link-btn" @click="showWarning = true">展开案件预警提醒</button>
    </div>

    <div class="search-form" v-search-enter="handleSearch">
      <div class="form-row">
        <div class="form-item">
          <label>案件编号</label>
          <input type="text" v-model="searchForm.caseNo" placeholder="请输入" class="form-input">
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
          <button class="btn btn-default" @click="expanded = !expanded">{{ expanded ? '收起查询条件' : '展开查询条件' }}</button>
        </div>
      </div>
      <div class="form-row" v-if="expanded">
        <div class="form-item">
          <label>科室类型</label>
          <select class="form-select" v-model="searchForm.departmentType">
            <option value="">请选择</option>
            <option value="临床科室">临床科室</option>
            <option value="职能部门">职能部门</option>
          </select>
        </div>
        <div class="form-item">
          <label>涉及人员</label>
          <input type="text" v-model="searchForm.involvedStaff" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>反馈人姓名</label>
          <input type="text" v-model="searchForm.feedbackPerson" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>病人号</label>
          <input type="text" v-model="searchForm.patientNo" placeholder="请输入" class="form-input">
        </div>
      </div>
      <div class="form-row" v-if="expanded">
        <div class="form-item">
          <label>联系方式</label>
          <input type="text" v-model="searchForm.contact" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>自定人员</label>
          <input type="text" v-model="searchForm.customStaff" placeholder="请输入" class="form-input">
        </div>
        <div class="form-item">
          <label>受理人</label>
          <input type="text" v-model="searchForm.handler" placeholder="请输入" class="form-input">
        </div>
      </div>
    </div>
    
    <div class="table-container">
      <div class="table-header">
        <div class="table-cell" style="width: 60px;">序号</div>
        <div class="table-cell" style="width: 150px;">案件编号</div>
        <div class="table-cell" style="width: 100px;">患者姓名</div>
        <div class="table-cell" style="width: 100px;">反馈人</div>
        <div class="table-cell" style="width: 100px;">反馈方式</div>
        <div class="table-cell" style="width: 150px;">涉及科室</div>
        <div class="table-cell" style="width: 100px;">案件类型</div>
        <div class="table-cell" style="width: 100px;">案件状态</div>
        <div class="table-cell" style="width: 120px;">最新回复时间</div>
        <div class="table-cell" style="width: 120px;">至联系反馈人</div>
        <div class="table-cell" style="width: 120px;">最后更新时间</div>
      </div>
      <div class="table-body">
        <div class="table-row" v-for="(item, index) in pagedData" :key="index">
          <div class="table-cell" style="width: 60px;">{{ (currentPage - 1) * pageSize + index + 1 }}</div>
          <div class="table-cell" style="width: 150px;">
            <span class="case-no" :class="item.caseNoClass">{{ item.caseNo }}</span>
          </div>
          <div class="table-cell" style="width: 100px;">{{ item.patientName }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.feedbackPerson }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.feedbackMethod }}</div>
          <div class="table-cell" style="width: 150px;">{{ item.department }}</div>
          <div class="table-cell" style="width: 100px;">{{ item.caseType }}</div>
          <div class="table-cell" style="width: 100px;">
            <span class="status-tag" :class="item.statusClass">{{ item.caseStatus }}</span>
          </div>
          <div class="table-cell" style="width: 120px;">
            <span class="reply-time" :class="item.replyTimeClass">{{ item.replyTime }}</span>
          </div>
          <div class="table-cell" style="width: 120px;">
            <span class="contact-status" :class="item.contactStatusClass">{{ item.contactStatus }}</span>
          </div>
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
import { ref, computed, reactive } from 'vue'

const tableData = ref([
  {
    caseNo: '000157420231022001',
    patientName: '张小明',
    feedbackPerson: '刘小红',
    feedbackMethod: '来访',
    department: '测试部门-医疗政...',
    caseType: '表扬',
    caseStatus: '已结案',
    statusClass: 'success',
    replyTime: '10-22 15:48',
    replyTimeClass: 'success',
    contactStatus: '已回复',
    contactStatusClass: 'success',
    lastUpdateTime: '2026-06-01 01:15:51',
    caseNoClass: ''
  },
  {
    caseNo: '000157420231022004',
    patientName: '张小明',
    feedbackPerson: '张晓红',
    feedbackMethod: '来函',
    department: '测试部门-门诊',
    caseType: '投诉',
    caseStatus: '跟进中',
    statusClass: 'processing',
    replyTime: '无新回复',
    replyTimeClass: 'warning',
    contactStatus: '',
    contactStatusClass: '',
    lastUpdateTime: '2023-10-22 15:45:21',
    caseNoClass: 'blue'
  },
  {
    caseNo: '000157420231022002',
    patientName: '宁小刀',
    feedbackPerson: '宁宁',
    feedbackMethod: '来电',
    department: '测试部门一',
    caseType: '表扬',
    caseStatus: '审批中',
    statusClass: 'pending',
    replyTime: '无新回复',
    replyTimeClass: 'warning',
    contactStatus: '超时952天',
    contactStatusClass: 'danger',
    lastUpdateTime: '2023-10-22 14:17:15',
    caseNoClass: 'blue'
  },
  {
    caseNo: '0001574320231022003',
    patientName: '宁溪',
    feedbackPerson: '宁城',
    feedbackMethod: '信访件',
    department: '门诊',
    caseType: '表扬',
    caseStatus: '已结案',
    statusClass: 'success',
    replyTime: '无新回复',
    replyTimeClass: 'warning',
    contactStatus: '',
    contactStatusClass: '',
    lastUpdateTime: '2023-10-22 13:20:05',
    caseNoClass: ''
  },
  {
    caseNo: '00015720231022001',
    patientName: '王小明',
    feedbackPerson: '张晓红',
    feedbackMethod: '来访',
    department: '门诊',
    caseType: '投诉',
    caseStatus: '跟进中',
    statusClass: 'processing',
    replyTime: '10-22 12:36',
    replyTimeClass: 'success',
    contactStatus: '',
    contactStatusClass: '',
    lastUpdateTime: '2023-10-22 12:36:20',
    caseNoClass: 'red'
  }
])

// 案件预警提醒
const showWarning = ref(true)
const warningExpanded = ref(true)
const refreshWarning = () => {
  warningExpanded.value = true
}
const warningList = [
  { caseNo: '0001582320260731001', desc: '主案件 · 意见 · 付世平', hours: '3542小时2分钟', deadline: '2026-07-31 00:00' },
  { caseNo: '0001582420260731002', desc: '协办 · 意见 · 付世平', hours: '3446小时2分钟', deadline: '2026-08-04 00:00' },
  { caseNo: '0001584120260803001', desc: '主案件 · 其他事件 · 付世平', hours: '3422小时2分钟', deadline: '2026-08-05 00:00' }
]

// 展开/收起查询条件
const expanded = ref(false)

// 筛选条件
const searchForm = reactive({
  caseNo: '',
  patientName: '',
  department: '',
  caseStatus: '',
  startDate: '',
  endDate: '',
  caseType: '',
  departmentType: '',
  involvedStaff: '',
  feedbackPerson: '',
  patientNo: '',
  contact: '',
  customStaff: '',
  handler: ''
})

// 已生效条件（点击查询/回车后才同步，避免输入或输入法上屏时实时过滤）
const appliedForm = reactive({
  caseNo: '',
  patientName: '',
  department: '',
  caseStatus: '',
  startDate: '',
  endDate: '',
  caseType: '',
  departmentType: '',
  involvedStaff: '',
  feedbackPerson: '',
  patientNo: '',
  contact: '',
  customStaff: '',
  handler: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const jumpPage = ref(1)

// 空条件忽略；文本模糊匹配；下拉精确匹配；日期比较前 10 位
const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (appliedForm.caseNo && !String(item.caseNo).includes(appliedForm.caseNo)) return false
    if (appliedForm.patientName && !String(item.patientName).includes(appliedForm.patientName)) return false
    if (appliedForm.feedbackPerson && !String(item.feedbackPerson).includes(appliedForm.feedbackPerson)) return false
    if (appliedForm.department && item.department !== appliedForm.department) return false
    if (appliedForm.caseStatus && item.caseStatus !== appliedForm.caseStatus) return false
    if (appliedForm.caseType && item.caseType !== appliedForm.caseType) return false
    // 数据中无受理时间字段，按最后更新时间近似过滤
    const updateDate = String(item.lastUpdateTime || '').slice(0, 10)
    if (appliedForm.startDate && updateDate < appliedForm.startDate.slice(0, 10)) return false
    if (appliedForm.endDate && updateDate > appliedForm.endDate.slice(0, 10)) return false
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
  Object.keys(searchForm).forEach(k => { searchForm[k] = '' })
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

.btn-default {
  background-color: #fff;
  color: #333;
  border: 1px solid #d9d9d9;
}

.btn-default:hover {
  color: #1890ff;
  border-color: #1890ff;
}

.warning-banner {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 12px 16px;
  margin-bottom: 12px;
}

.warning-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.warning-title {
  font-size: 14px;
  font-weight: 600;
  color: #874d00;
}

.warning-stat.danger {
  color: #f5222d;
  font-weight: 600;
  font-size: 14px;
}

.warning-stat.warning {
  color: #faad14;
  font-weight: 600;
  font-size: 14px;
}

.warning-actions {
  margin-left: auto;
  display: flex;
  gap: 12px;
}

.link-btn {
  background: transparent;
  border: none;
  color: #1890ff;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
}

.link-btn:hover {
  text-decoration: underline;
}

.warning-list {
  margin-top: 10px;
  max-height: 160px;
  overflow-y: auto;
  border-top: 1px dashed #ffe58f;
  padding-top: 8px;
}

.warning-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  padding: 4px 0;
}

.warning-tag {
  background: #fff1f0;
  color: #f5222d;
  border: 1px solid #ffa39e;
  border-radius: 3px;
  padding: 0 6px;
  font-size: 12px;
}

.warning-case {
  color: #1890ff;
}

.warning-desc {
  color: #666;
}

.warning-time {
  margin-left: auto;
  color: #999;
}

.warning-collapsed {
  margin-bottom: 12px;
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

.case-no {
  color: #666;
}

.case-no.blue {
  color: #1890ff;
}

.case-no.red {
  color: #f5222d;
}

.status-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.status-tag.success {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.status-tag.processing {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}

.status-tag.pending {
  background-color: #fff7e6;
  color: #fa8c16;
  border: 1px solid #ffd591;
}

.reply-time {
  font-size: 13px;
}

.reply-time.success {
  color: #52c41a;
}

.reply-time.warning {
  color: #faad14;
}

.contact-status {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.contact-status.success {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}

.contact-status.danger {
  background-color: #fff2f0;
  color: #f5222d;
  border: 1px solid #ffccc7;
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
</style>
