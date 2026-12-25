<template>
  <div class="page-container">
    <div class="breadcrumb">
      <router-link to="/" class="breadcrumb-item">首页</router-link>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item">处理案件</span>
      <span class="breadcrumb-separator">›</span>
      <span class="breadcrumb-item active">{{ isEdit ? '案件编辑' : '新增案件' }}</span>
    </div>
    
    <!-- 自动保存提示 -->
    <div class="auto-save-bar" v-if="lastSaveTime && !isEdit">
      <div class="auto-save-info">
        <span class="save-icon">💾</span>
        <span>已自动保存于 {{ lastSaveTime }}</span>
      </div>
      <div class="auto-save-actions">
        <button class="btn-text" @click="manualSave">立即保存</button>
        <button class="btn-text" @click="clearDraft">清除草稿</button>
      </div>
    </div>
    
    <div id="auto-save-tip" class="save-toast" style="display: none;">
      <span>💾 已自动保存</span>
    </div>
    
    <div class="form-wrapper">
      <div id="section-1" class="form-section">
        <div class="section-title">01.患者信息</div>
        <div class="form-row">
          <div class="form-item required">
            <label>姓名</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.patientName">
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>病人号</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.patientNo">
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>年龄</label>
            <input type="text" placeholder="请输入年龄，如：35、3岁8个月、18个月" class="form-input age-input" maxlength="10" v-model="patientAgeText" @blur="normalizeAge('patient')">
            <div class="age-format-tip">年龄格式：纯数字（如 35）、X岁/年（如 3岁、3年）、X岁/年Y个月（如 3岁8个月、3年8、3岁半）、X个月（如 18个月）</div>
            <div class="age-error" v-if="ageErrors.patient">{{ ageErrors.patient }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>性别（选填）</label>
            <div class="radio-group">
              <label class="radio-item">
                <input type="radio" name="patient-gender" value="男" v-model="form.patientGender">
                <span>男</span>
              </label>
              <label class="radio-item">
                <input type="radio" name="patient-gender" value="女" v-model="form.patientGender">
                <span>女</span>
              </label>
              <label class="radio-item">
                <input type="radio" name="patient-gender" value="保密" v-model="form.patientGender">
                <span>保密</span>
              </label>
            </div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>联系方式</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.patientContact">
            <div class="input-hint">输入后点击回车保存，最多输入3个</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>邮箱/地址</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.patientEmail">
          </div>
        </div>
      </div>

      <div id="section-2" class="form-section">
        <div class="section-title">02.反馈人信息</div>
        <div class="form-row">
          <div class="form-item required">
            <label>与患者关系</label>
            <select class="form-select" v-model="form.relation">
              <option value="">请选择</option>
              <option value="本人">本人</option>
              <option value="父母">父母</option>
              <option value="配偶">配偶</option>
              <option value="子女">子女</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>姓名</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.feedbackName">
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>年龄</label>
            <input type="text" placeholder="请输入年龄，如：35、3岁8个月、18个月" class="form-input age-input" maxlength="10" v-model="feedbackAgeText" @blur="normalizeAge('feedback')">
            <div class="age-format-tip">年龄格式：纯数字（如 35）、X岁/年（如 3岁、3年）、X岁/年Y个月（如 3岁8个月、3年8、3岁半）、X个月（如 18个月）</div>
            <div class="age-error" v-if="ageErrors.feedback">{{ ageErrors.feedback }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>性别（选填）</label>
            <div class="radio-group">
              <label class="radio-item">
                <input type="radio" name="feedback-gender" value="男" v-model="form.feedbackGender">
                <span>男</span>
              </label>
              <label class="radio-item">
                <input type="radio" name="feedback-gender" value="女" v-model="form.feedbackGender">
                <span>女</span>
              </label>
              <label class="radio-item">
                <input type="radio" name="feedback-gender" value="保密" v-model="form.feedbackGender">
                <span>保密</span>
              </label>
            </div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>联系方式</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.feedbackContact">
            <div class="input-hint">输入后点击回车保存，最多输入3个</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>邮箱/地址</label>
            <input type="text" placeholder="请点击输入" class="form-input" v-model="form.feedbackEmail">
          </div>
        </div>
      </div>

      <div id="section-3" class="form-section">
        <div class="section-title">03.受理信息</div>
        <div class="form-row">
          <div class="form-item required">
            <label>受理组</label>
            <select class="form-select" v-model="form.acceptGroup">
              <option value="">请选择</option>
              <option value="测试服务组">测试服务组</option>
              <option value="投诉管理组">投诉管理组</option>
              <option value="医务管理组">医务管理组</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>受理人</label>
            <select class="form-select" v-model="form.acceptPerson">
              <option value="">请选择</option>
              <option value="付世平">付世平</option>
              <option value="李晓明">李晓明</option>
              <option value="王芳">王芳</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>案件类型</label>
            <select class="form-select" v-model="form.caseType">
              <option value="">请选择</option>
              <option value="投诉">投诉</option>
              <option value="表扬">表扬</option>
              <option value="建议">建议</option>
              <option value="咨询">咨询</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>回复类型</label>
            <select class="form-select" v-model="form.replyType">
              <option value="">请选择</option>
              <option value="无需回复反馈人">无需回复反馈人</option>
              <option value="需回复反馈人">需回复反馈人</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>受理日期</label>
            <input type="text" placeholder="请选择日期: yyyy-MM-dd" class="form-input date-input" v-model="form.acceptDate">
          </div>
        </div>
      </div>

      <div id="section-4" class="form-section">
        <div class="section-title">04.原因及其诉求</div>
        <div class="form-row">
          <div class="form-item required">
            <label>涉及环节</label>
            <select class="form-select" v-model="form.link">
              <option value="">请选择涉及环节</option>
              <option value="临床">临床</option>
              <option value="医技">医技</option>
              <option value="护理">护理</option>
              <option value="行政">行政</option>
              <option value="后勤">后勤</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>原因分类</label>
            <select class="form-select" v-model="form.reason">
              <option value="">请选择</option>
              <option value="服务态度">服务态度</option>
              <option value="医疗质量">医疗质量</option>
              <option value="就医流程">就医流程</option>
              <option value="环境卫生">环境卫生</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>反馈原因</label>
            <select class="form-select" v-model="form.feedbackReason">
              <option value="">请选择</option>
              <option value="服务态度">服务态度</option>
              <option value="医疗质量">医疗质量</option>
              <option value="就医流程">就医流程</option>
              <option value="环境卫生">环境卫生</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>诉求</label>
            <select class="form-select" v-model="form.appeal">
              <option value="">请选择</option>
              <option value="致歉">致歉</option>
              <option value="解释说明">解释说明</option>
              <option value="整改">整改</option>
              <option value="赔偿">赔偿</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>反馈时间</label>
            <input type="text" placeholder="请选择日期: yyyy-MM-dd" class="form-input date-input" v-model="form.feedbackTime">
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>反馈内容</label>
            <textarea placeholder="请点击输入" class="form-textarea" rows="6" maxlength="2000" v-model="form.feedbackContent"></textarea>
            <div class="textarea-footer">
              <span class="word-count">{{ (form.feedbackContent || '').length }}/2000</span>
              <button class="btn-add" type="button">+ 添加</button>
            </div>
          </div>
        </div>
      </div>

      <div id="section-5" class="form-section">
        <div class="section-title">05.反馈方式与涉及人员</div>
        <div class="form-row">
          <div class="form-item required">
            <label>反馈方式</label>
            <select class="form-select" v-model="form.feedbackMethod">
              <option value="">请选择</option>
              <option value="来电">来电</option>
              <option value="来访">来访</option>
              <option value="来函">来函</option>
              <option value="网络">网络</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>涉及科室</label>
            <select class="form-select" v-model="form.department">
              <option value="">请选择</option>
              <option value="服务测试">服务测试</option>
              <option value="门诊">门诊</option>
              <option value="内科">内科</option>
              <option value="外科">外科</option>
              <option value="财务科">财务科</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item required">
            <label>科室类别</label>
            <select class="form-select" v-model="form.deptCategory">
              <option value="">请选择</option>
              <option value="门诊">门诊</option>
              <option value="急诊">急诊</option>
              <option value="住院">住院</option>
              <option value="医技">医技</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>涉及人员</label>
            <select class="form-select" v-model="form.personnel">
              <option value="">请选择</option>
              <option value="医生">医生</option>
              <option value="护士">护士</option>
              <option value="医技人员">医技人员</option>
              <option value="后勤人员">后勤人员</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>自定义涉及人员</label>
            <input type="text" placeholder="请填写自定义涉及对象，输入后点击回车保存" class="form-input" v-model="form.customPersonnel">
          </div>
        </div>
      </div>

      <div id="section-6" class="form-section">
        <div class="section-title">06.病历摘要</div>
        <div class="medical-records-list">
          <div
            v-for="(record, index) in medicalRecords"
            :key="record.id"
            class="medical-record-item"
          >
            <div class="record-form-row">
              <div class="form-item">
                <label>就诊日期</label>
                <div class="date-input-wrapper">
                  <span class="date-icon">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="%23999" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </span>
                  <input type="text" placeholder="请选择日期: yyyy-MM-dd" class="form-input" v-model="record.date" @focus="openDatePicker($event, record)">
                </div>
              </div>
            </div>
            <div class="record-form-row">
              <div class="form-item">
                <label>就诊描述</label>
                <textarea
                  placeholder="请点击输入"
                  class="form-textarea"
                  rows="3"
                  maxlength="2000"
                  v-model="record.description"
                ></textarea>
                <div class="textarea-footer">
                  <span class="word-count">{{ (record.description || '').length }}/2000字</span>
                  <button class="btn-delete" @click="removeMedicalRecord(index)">删除</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item add-record-wrapper">
            <button class="btn-add-inline" @click="addMedicalRecord">+ 添加</button>
          </div>
        </div>
      </div>

      <div id="section-7" class="form-section">
        <div class="section-title">07.跟进记录</div>
        <div class="section-desc">根据案件类型分别记录跟进情况，每类支持添加多条记录</div>
        <div class="followup-modules">
          <div
            v-for="module in followupModules"
            :key="module.key"
            class="followup-module"
            :class="'module-' + module.key"
            :style="{ '--module-color': module.color, '--module-bg': module.bg, '--module-border': module.border }"
          >
            <div class="module-header">
              <div class="module-title">
                <span class="module-dot"></span>
                <span class="module-name">{{ module.label }}</span>
                <span class="module-count">{{ followupRecords[module.key].length }} 条</span>
              </div>
              <button class="btn-add-record" @click="addFollowupRecord(module.key)">
                <span class="add-icon">+</span>
                <span>添加</span>
              </button>
            </div>
            <div class="module-body" v-if="followupRecords[module.key].length > 0">
              <div
                v-for="(record, index) in followupRecords[module.key]"
                :key="record.id"
                class="record-item"
              >
                <div class="record-form-row">
                  <div class="form-item required">
                    <label>跟进类型</label>
                    <select class="form-select" v-model="record.type">
                      <option value="">请选择</option>
                      <option v-for="opt in module.typeOptions" :key="opt" :value="opt">{{ opt }}</option>
                    </select>
                  </div>
                </div>
                <div class="record-form-row">
                  <div class="form-item required">
                    <label>跟进日期</label>
                    <input type="text" placeholder="请选择日期: yyyy-MM-dd" class="form-input date-input" v-model="record.date">
                  </div>
                </div>
                <div class="record-form-row">
                  <div class="form-item required">
                    <label>跟进描述</label>
                    <textarea
                      placeholder="请点击输入"
                      class="form-textarea"
                      rows="3"
                      maxlength="2000"
                      v-model="record.description"
                    ></textarea>
                    <div class="textarea-footer">
                      <span class="word-count">{{ (record.description || '').length }}/2000</span>
                      <button class="btn-delete" @click="removeFollowupRecord(module.key, index)">删除</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="module-empty" v-else>
              <span>暂无跟进记录，点击右上角"添加"按钮新增</span>
            </div>
          </div>
        </div>
      </div>

      <div id="section-8" class="form-section">
        <div class="section-title">08.处理结果</div>
        <div class="section-desc">请按案件处理的实际情况进行勾选</div>
        <div class="form-row">
          <div class="form-item">
            <div class="checkbox-group">
              <label class="checkbox-item">
                <input type="checkbox" value="不涉及" v-model="form.results">
                <span>不涉及</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="转不良事件" v-model="form.results">
                <span>转不良事件</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="持续质量改进" v-model="form.results">
                <span>持续质量改进</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="有出现过医疗暴力" v-model="form.results">
                <span>有出现过医疗暴力</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="纠纷处理" v-model="form.results">
                <span>纠纷处理</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="经济损失" v-model="form.results">
                <span>经济损失</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="曾进行鉴定" v-model="form.results">
                <span>曾进行鉴定</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="存在行政处罚" v-model="form.results">
                <span>存在行政处罚</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" value="其他处理结果" v-model="form.results">
                <span>其他处理结果</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div id="section-9" class="form-section">
        <div class="section-title">09.上传附件（选填）</div>
        <div class="form-row">
          <div class="form-item">
            <label>类型</label>
            <select class="form-select">
              <option value="">请选择</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <label>类型</label>
            <select class="form-select">
              <option value="">请选择</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-item">
            <div class="upload-area">
              <span class="upload-hint">支持扩展名为: xls, doc, docx, pdf, jpg</span>
              <div class="upload-buttons">
                <button class="btn-upload">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" style="width:14px;height:14px;">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke-width="2"/>
                    <polyline points="17 8 12 3 7 8" stroke-width="2"/>
                    <line x1="12" y1="3" x2="12" y2="15" stroke-width="2"/>
                  </svg>
                  附件上传
                </button>
                <button class="btn-upload-outline">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" style="width:14px;height:14px;">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
                    <path d="M3 9h18M9 21V9" stroke-width="2"/>
                  </svg>
                  高拍仪拍照
                </button>
                <button class="btn-add">+ 添加</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="form-actions">
      <button class="btn btn-primary" @click="submitCase(isEdit ? '' : '跟进中')">{{ isEdit ? '保存修改' : '生成案件' }}</button>
      <button class="btn btn-outline" v-if="!isEdit" @click="submitCase('已结案')">直接归档</button>
      <button class="btn btn-outline" v-if="!isEdit" @click="saveDraft">保存为草稿</button>
      <button class="btn btn-outline" v-else @click="goBackToDetail">取消</button>
    </div>

    <div class="sidebar-nav">
      <div class="nav-item active" @click="scrollToSection('section-1')">01.患者信息</div>
      <div class="nav-item" @click="scrollToSection('section-2')">02.反馈人信息</div>
      <div class="nav-item" @click="scrollToSection('section-3')">03.受理信息</div>
      <div class="nav-item" @click="scrollToSection('section-4')">04.原因及其诉求</div>
      <div class="nav-item" @click="scrollToSection('section-5')">05.反馈方式与涉及人员</div>
      <div class="nav-item" @click="scrollToSection('section-6')">06.病历摘要</div>
      <div class="nav-item" @click="scrollToSection('section-7')">07.跟进记录</div>
      <div class="nav-item" @click="scrollToSection('section-8')">08.处理结果</div>
      <div class="nav-item" @click="scrollToSection('section-9')">09.上传附件（选填）</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { toMonths, parseAge, formatAgeInput } from '../../utils/age'
import { getCase, saveCase, generateCaseNo, formatDateTime } from '../../utils/caseStore'

const router = useRouter()
const route = useRoute()

// 路由为 /process-cases/edit/:id 时进入编辑模式
const isEdit = computed(() => route.name === 'processCasesEdit')
const editCaseNo = computed(() => route.params.id || route.query.id || '')
const DRAFT_KEY = 'process_cases_add_draft'

const activeSection = ref('section-1')
const autoSaveTimer = ref(null)
const lastSaveTime = ref('')

// 案件表单（受控）
const form = reactive({
  // 患者信息
  patientName: '',
  patientNo: '',
  patientGender: '',
  patientContact: '',
  patientEmail: '',
  // 反馈人信息
  relation: '',
  feedbackName: '',
  feedbackGender: '',
  feedbackContact: '',
  feedbackEmail: '',
  // 受理信息
  acceptGroup: '',
  acceptPerson: '',
  caseType: '',
  replyType: '',
  acceptDate: '',
  // 原因及其诉求
  link: '',
  reason: '',
  feedbackReason: '',
  appeal: '',
  feedbackTime: '',
  feedbackContent: '',
  // 反馈方式与涉及人员
  feedbackMethod: '',
  department: '',
  deptCategory: '',
  personnel: '',
  customPersonnel: '',
  // 处理结果
  results: []
})

// 年龄：与现有系统一致的单输入框，支持 35 / 3岁8个月 / 3年8 / 3岁半 / 18个月 等格式，提交时解析为 ageMonths
const patientAgeText = ref('')
const feedbackAgeText = ref('')
const ageErrors = reactive({ patient: '', feedback: '' })

// 失焦时校验年龄格式（保持用户输入，保存/详情按统一格式输出）
const normalizeAge = (field) => {
  const text = field === 'patient' ? patientAgeText.value : feedbackAgeText.value
  if (!String(text || '').trim()) {
    ageErrors[field] = ''
    return
  }
  const res = parseAge(text)
  ageErrors[field] = res.error || ''
}

// 病历摘要
const medicalRecords = ref([])
let medicalRecordIdCounter = 0
const addMedicalRecord = () => {
  medicalRecordIdCounter += 1
  medicalRecords.value.push({
    id: `med_${Date.now()}_${medicalRecordIdCounter}`,
    date: '',
    description: ''
  })
}
const removeMedicalRecord = (index) => {
  medicalRecords.value.splice(index, 1)
}

// 日期选择器（简单实现：使用原生 type="date" 触发）
const openDatePicker = (event, record) => {
  const input = event.target
  // 切换为 type=date 以触发原生日期选择器
  input.type = 'date'
  input.focus()
  const onBlur = () => {
    input.type = 'text'
    input.removeEventListener('blur', onBlur)
    // 格式化日期显示
    if (record.date) {
      const d = new Date(record.date)
      if (!isNaN(d.getTime())) {
        record.date = record.date // 保持 yyyy-MM-dd 格式
      }
    }
  }
  input.addEventListener('blur', onBlur)
}

// 跟进记录 4 个模块定义
const followupModules = ref([
  {
    key: 'complaint',
    label: '投诉',
    color: '#1890ff',
    bg: '#e6f7ff',
    border: '#91d5ff',
    typeOptions: ['电话沟通', '现场协调', '面谈约谈', '书面回复', '其他']
  },
  {
    key: 'petition',
    label: '信访',
    color: '#722ed1',
    bg: '#f9f0ff',
    border: '#d3adf7',
    typeOptions: ['接待来访', '电话回复', '书面答复', '实地走访', '其他']
  },
  {
    key: 'claim',
    label: '理赔',
    color: '#fa8c16',
    bg: '#fff7e6',
    border: '#ffd591',
    typeOptions: ['案件审核', '协商谈判', '协议签订', '款项支付', '其他']
  },
  {
    key: 'investigation',
    label: '行政调查',
    color: '#52c41a',
    bg: '#f6ffed',
    border: '#b7eb8f',
    typeOptions: ['现场调查', '资料调取', '询问笔录', '专家评审', '其他']
  }
])

// 各模块跟进记录数据
const followupRecords = ref({
  complaint: [],
  petition: [],
  claim: [],
  investigation: []
})

let recordIdCounter = 0
const createEmptyRecord = () => {
  recordIdCounter += 1
  return {
    id: `rec_${Date.now()}_${recordIdCounter}`,
    type: '',
    date: '',
    description: ''
  }
}

// 添加跟进记录
const addFollowupRecord = (key) => {
  followupRecords.value[key].push(createEmptyRecord())
}

// 删除跟进记录
const removeFollowupRecord = (key, index) => {
  followupRecords.value[key].splice(index, 1)
}

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = sectionId
  }
}

const handleScroll = () => {
  const sections = ['section-1', 'section-2', 'section-3', 'section-4', 'section-5', 'section-6', 'section-7', 'section-8', 'section-9']
  for (let i = sections.length - 1; i >= 0; i--) {
    const element = document.getElementById(sections[i])
    if (element && element.getBoundingClientRect().top <= 150) {
      activeSection.value = sections[i]
      break
    }
  }
}

const clonePlain = (val) => JSON.parse(JSON.stringify(val))

// 保存草稿（表单状态整体序列化，便于恢复）
const saveToLocalStorage = () => {
  if (isEdit.value) return
  const data = {
    form: clonePlain(form),
    patientAgeText: patientAgeText.value,
    feedbackAgeText: feedbackAgeText.value,
    medicalRecords: clonePlain(medicalRecords.value),
    followupRecords: clonePlain(followupRecords.value),
    lastSaveTime: formatDateTime(),
    caseType: 'process-cases-add'
  }
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data))
  } catch (e) {
    // 忽略存储异常
  }
  lastSaveTime.value = data.lastSaveTime

  // 显示保存提示
  const saveTip = document.getElementById('auto-save-tip')
  if (saveTip) {
    saveTip.style.display = 'block'
    setTimeout(() => {
      saveTip.style.display = 'none'
    }, 3000)
  }
}

// 从本地存储恢复草稿
const loadFromLocalStorage = () => {
  if (isEdit.value) return false
  const saved = localStorage.getItem(DRAFT_KEY)
  if (!saved) return false
  try {
    const data = JSON.parse(saved)
    if (!data.form) return false
    Object.keys(form).forEach(key => {
      if (data.form[key] !== undefined && data.form[key] !== null) {
        form[key] = data.form[key]
      }
    })
    if (typeof data.patientAgeText === 'string') patientAgeText.value = data.patientAgeText
    else if (data.patientAge) patientAgeText.value = formatAgeInput(toMonths(data.patientAge.years, data.patientAge.months))
    if (typeof data.feedbackAgeText === 'string') feedbackAgeText.value = data.feedbackAgeText
    else if (data.feedbackAge) feedbackAgeText.value = formatAgeInput(toMonths(data.feedbackAge.years, data.feedbackAge.months))
    if (Array.isArray(data.medicalRecords)) medicalRecords.value = data.medicalRecords
    if (data.followupRecords) {
      Object.keys(followupRecords.value).forEach(key => {
        followupRecords.value[key] = Array.isArray(data.followupRecords[key]) ? data.followupRecords[key] : []
      })
    }
    if (data.lastSaveTime) lastSaveTime.value = data.lastSaveTime
    return true
  } catch (e) {
    console.error('加载保存数据失败:', e)
  }
  return false
}

// 清除本地存储
const clearLocalStorage = () => {
  localStorage.removeItem(DRAFT_KEY)
}

// 自动保存定时器
const startAutoSave = () => {
  autoSaveTimer.value = setInterval(() => {
    saveToLocalStorage()
  }, 120000) // 2分钟自动保存一次
}

// 手动保存
const manualSave = () => {
  saveToLocalStorage()
  alert('保存成功')
}

// 保存为草稿（按钮）
const saveDraft = () => {
  saveToLocalStorage()
  alert('草稿保存成功')
}

// 清除草稿
const clearDraft = () => {
  if (confirm('确定要清除已保存的草稿吗？')) {
    clearLocalStorage()
    lastSaveTime.value = ''
    location.reload()
  }
}

// 编辑模式：回填已保存的案件数据；原型内置案件首次编辑时用详情页默认值兜底
const loadEditCase = () => {
  const data = getCase(editCaseNo.value) || {
    patient: { name: '匿名（电话139F015B2）', patientNo: 'F015T2', ageMonths: null, gender: '保密', contact: '139F015B2', emailAddress: '' },
    feedback: { relation: '父母', name: '匿名（电话139F015B2）', ageMonths: null, gender: '保密', contact: '', emailAddress: '' },
    accept: { acceptGroup: '测试服务组', acceptPerson: '付世平', caseType: '建议', replyType: '无需回复反馈人', acceptDate: '2026-07-30 15:12:53' },
    reason: { links: ['临床'], reason: '医疗质量', appeal: '整改', summary: '2026-07-30: 【满意度闭环案件】综合评分1.67分，患者反馈医生态度需改善 涉及科室: 服务测试' },
    involve: { feedbackMethod: '来电', department: '服务测试', deptCategory: '门诊', personnel: '医生', customPersonnel: '' },
    feedbackTime: '2026-07-30',
    medicalRecords: [],
    followupRecords: {},
    results: []
  }
  form.patientName = data.patient?.name || ''
  form.patientNo = data.patient?.patientNo || ''
  form.patientGender = data.patient?.gender || ''
  form.patientContact = data.patient?.contact === '-' ? '' : (data.patient?.contact || '')
  form.patientEmail = data.patient?.emailAddress === '-' ? '' : (data.patient?.emailAddress || '')
  form.relation = data.feedback?.relation || ''
  form.feedbackName = data.feedback?.name || ''
  form.feedbackGender = data.feedback?.gender || ''
  form.feedbackContact = data.feedback?.contact === '-' ? '' : (data.feedback?.contact || '')
  form.feedbackEmail = data.feedback?.emailAddress === '-' ? '' : (data.feedback?.emailAddress || '')
  form.acceptGroup = data.accept?.acceptGroup || ''
  form.acceptPerson = data.accept?.acceptPerson || ''
  form.caseType = data.accept?.caseType || ''
  form.replyType = data.accept?.replyType || ''
  form.acceptDate = data.accept?.acceptDate || ''
  form.link = data.reason?.links?.[0] || ''
  form.reason = data.reason?.reason || ''
  form.appeal = data.reason?.appeal === '-' ? '' : (data.reason?.appeal || '')
  form.feedbackTime = data.feedbackTime || ''
  form.feedbackContent = data.reason?.summary || ''
  form.feedbackMethod = data.involve?.feedbackMethod || ''
  form.department = data.involve?.department || ''
  form.deptCategory = data.involve?.deptCategory || ''
  form.personnel = data.involve?.personnel === '-' ? '' : (data.involve?.personnel || '')
  form.customPersonnel = data.involve?.customPersonnel === '-' ? '' : (data.involve?.customPersonnel || '')
  form.results = Array.isArray(data.results) ? [...data.results] : []

  patientAgeText.value = formatAgeInput(data.patient?.ageMonths)
  feedbackAgeText.value = formatAgeInput(data.feedback?.ageMonths)
  ageErrors.patient = ''
  ageErrors.feedback = ''

  medicalRecords.value = Array.isArray(data.medicalRecords) ? clonePlain(data.medicalRecords) : []
  Object.keys(followupRecords.value).forEach(key => {
    followupRecords.value[key] = Array.isArray(data.followupRecords?.[key]) ? clonePlain(data.followupRecords[key]) : []
  })
}

// 年龄校验：未填写返回 null；填写非法返回 error
const resolveAgeMonths = (ageText, field, label) => {
  const res = parseAge(ageText.value)
  if (res.error) {
    ageErrors[field] = res.error
    return { error: `${label}：${res.error}` }
  }
  ageErrors[field] = ''
  return { value: res.value }
}

// 生成案件 / 直接归档 / 保存修改
const submitCase = (status) => {
  const missing = []
  if (!String(form.patientName).trim()) missing.push('患者姓名')
  if (!String(form.patientNo).trim()) missing.push('病人号')
  if (!form.relation) missing.push('反馈人与患者关系')
  if (!String(form.feedbackName).trim()) missing.push('反馈人姓名')
  if (!form.acceptGroup) missing.push('受理组')
  if (!form.acceptPerson) missing.push('受理人')
  if (!form.caseType) missing.push('案件类型')
  if (!form.replyType) missing.push('回复类型')
  if (!form.link) missing.push('涉及环节')
  if (!form.reason) missing.push('原因')
  if (!String(form.feedbackTime).trim()) missing.push('反馈时间')
  if (!String(form.feedbackContent).trim()) missing.push('反馈内容')
  if (!form.feedbackMethod) missing.push('反馈方式')
  if (!form.department) missing.push('涉及科室')
  if (!form.deptCategory) missing.push('科室类别')
  if (missing.length > 0) {
    alert('请填写以下必填项：\n' + missing.join('、'))
    return
  }

  const patientAgeResult = resolveAgeMonths(patientAgeText, 'patient', '患者年龄')
  if (patientAgeResult.error) { alert(patientAgeResult.error); return }
  const feedbackAgeResult = resolveAgeMonths(feedbackAgeText, 'feedback', '反馈人年龄')
  if (feedbackAgeResult.error) { alert(feedbackAgeResult.error); return }

  const existing = isEdit.value ? getCase(editCaseNo.value) : null
  const now = formatDateTime()
  const caseNo = isEdit.value ? (editCaseNo.value || existing?.caseNo || generateCaseNo()) : generateCaseNo()
  const record = {
    caseNo,
    creator: existing?.creator || '付世平',
    acceptTime: existing?.acceptTime || now,
    createdAt: existing?.createdAt || now,
    status: isEdit.value ? (existing?.status || '跟进中') : (status || '跟进中'),
    patient: {
      name: String(form.patientName).trim(),
      patientNo: String(form.patientNo).trim(),
      ageMonths: patientAgeResult.value,
      gender: form.patientGender || '保密',
      contact: String(form.patientContact).trim() || '-',
      emailAddress: String(form.patientEmail).trim() || '-'
    },
    feedback: {
      relation: form.relation,
      name: String(form.feedbackName).trim(),
      ageMonths: feedbackAgeResult.value,
      gender: form.feedbackGender || '保密',
      contact: String(form.feedbackContact).trim() || '-',
      emailAddress: String(form.feedbackEmail).trim() || '-'
    },
    accept: {
      acceptGroup: form.acceptGroup,
      acceptPerson: form.acceptPerson,
      caseType: form.caseType,
      replyType: form.replyType,
      replyDate: existing?.accept?.replyDate || '-',
      acceptDate: String(form.acceptDate).trim() || (existing?.accept?.acceptDate || now)
    },
    reason: {
      links: form.link ? [form.link] : [],
      reason: form.reason,
      appeal: form.appeal || '-',
      summary: String(form.feedbackContent).trim()
    },
    involve: {
      feedbackMethod: form.feedbackMethod,
      department: form.department,
      deptCategory: form.deptCategory,
      personnel: form.personnel || '-',
      customPersonnel: String(form.customPersonnel).trim() || '-'
    },
    feedbackTime: String(form.feedbackTime).trim(),
    medicalRecords: clonePlain(medicalRecords.value),
    followupRecords: clonePlain(followupRecords.value),
    results: [...form.results]
  }
  saveCase(record)
  if (!isEdit.value) {
    clearLocalStorage()
    lastSaveTime.value = ''
  }
  router.push(`/process-cases/detail/${caseNo}`)
}

// 编辑模式取消：返回详情
const goBackToDetail = () => {
  if (editCaseNo.value) {
    router.push(`/process-cases/detail/${editCaseNo.value}`)
  } else {
    router.back()
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  if (isEdit.value) {
    loadEditCase()
  } else {
    loadFromLocalStorage()
    startAutoSave()
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (autoSaveTimer.value) {
    clearInterval(autoSaveTimer.value)
  }
})
</script>

<style scoped>
.page-container {
  padding: 20px;
  background-color: #f0f2f5;
  min-height: 100%;
  position: relative;
}

.breadcrumb {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
  position: sticky;
  top: 56px;
  background-color: #f0f2f5;
  z-index: 10;
}

.auto-save-bar {
  position: fixed;
  top: 56px;
  left: 220px;
  right: 0;
  background-color: #e6f7ff;
  border-bottom: 1px solid #91d5ff;
  padding: 8px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  z-index: 20;
}

.auto-save-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1890ff;
}

.auto-save-actions {
  display: flex;
  gap: 16px;
}

.btn-text {
  background: none;
  border: none;
  color: #1890ff;
  cursor: pointer;
  font-size: 13px;
  padding: 4px 8px;
}

.btn-text:hover {
  text-decoration: underline;
}

.save-toast {
  position: fixed;
  top: 100px;
  right: 20px;
  background-color: #52c41a;
  color: #fff;
  padding: 12px 20px;
  border-radius: 4px;
  font-size: 14px;
  z-index: 1000;
  animation: fadeInOut 3s ease-in-out;
}

@keyframes fadeInOut {
  0% { opacity: 0; transform: translateY(-20px); }
  10% { opacity: 1; transform: translateY(0); }
  90% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-20px); }
}

@media (max-width: 768px) {
  .auto-save-bar {
    left: 0;
    flex-direction: column;
    gap: 8px;
    padding: 8px 12px;
  }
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

.form-wrapper {
  background-color: #fff;
  border-radius: 4px;
  padding: 24px;
  max-width: 800px;
  margin-right: 220px;
  margin-bottom: 100px;
}

.form-section {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid #f0f0f0;
}

.form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-left: 8px;
  border-left: 3px solid #1890ff;
}

.section-desc {
  font-size: 13px;
  color: #999;
  margin-bottom: 16px;
}

.form-row {
  margin-bottom: 16px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item label {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.form-item.required label::before {
  content: '*';
  color: #ff4d4f;
  margin-right: 4px;
}

.form-input {
  width: 100%;
  height: 36px;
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
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Crect x='3' y='4' width='18' height='18' rx='2'/%3E%3Cline x1='16' y1='2' x2='16' y2='6'/%3E%3Cline x1='8' y1='2' x2='8' y2='6'/%3E%3Cline x1='3' y1='10' x2='21' y2='10'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.form-select {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  background-color: #fff;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;
  box-sizing: border-box;
}

.form-select:focus {
  border-color: #1890ff;
}

.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  resize: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-textarea:focus {
  border-color: #1890ff;
}

.textarea-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}

.word-count {
  font-size: 12px;
  color: #999;
}

.input-hint {
  font-size: 12px;
  color: #999;
  margin-top: -4px;
}

.radio-group {
  display: flex;
  gap: 24px;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.radio-item input[type="radio"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.checkbox-item input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.btn-add {
  background: none;
  border: none;
  color: #1890ff;
  font-size: 14px;
  cursor: pointer;
  padding: 0;
}

.btn-add:hover {
  text-decoration: underline;
}

.btn-add-section {
  width: 100%;
  height: 80px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  background-color: #fafafa;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-add-section:hover {
  border-color: #1890ff;
  color: #1890ff;
  background-color: #e6f7ff;
}

.upload-area {
  padding: 20px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  background-color: #fafafa;
}

.upload-hint {
  font-size: 12px;
  color: #999;
  margin-bottom: 12px;
  display: block;
}

.upload-buttons {
  display: flex;
  gap: 12px;
}

.btn-upload {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  background-color: #1890ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-upload:hover {
  background-color: #40a9ff;
}

.btn-upload-outline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  background-color: #fff;
  color: #1890ff;
  border: 1px solid #1890ff;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-upload-outline:hover {
  background-color: #e6f7ff;
}

.form-actions {
  position: fixed;
  bottom: 0;
  left: 220px;
  right: 0;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 40px;
  background-color: #fff;
  border-top: 1px solid #f0f0f0;
  z-index: 50;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 24px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #1890ff;
  color: #fff;
}

.btn-primary:hover {
  background-color: #40a9ff;
}

.btn-outline {
  background-color: #fff;
  color: #666;
  border: 1px solid #d9d9d9;
}

.btn-outline:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.sidebar-nav {
  position: fixed;
  right: 20px;
  top: 120px;
  width: 180px;
  background-color: #fff;
  border-radius: 4px;
  padding: 12px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.nav-item {
  padding: 10px 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-item:hover {
  background-color: #f5f5f5;
  color: #1890ff;
}

.nav-item.active {
  background-color: #e6f7ff;
  color: #1890ff;
}

/* ==================== 跟进记录 4 模块样式 ==================== */
.followup-modules {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 8px;
}

.followup-module {
  border: 1px solid var(--module-border, #d9d9d9);
  border-left: 4px solid var(--module-color, #1890ff);
  border-radius: 6px;
  background-color: #fff;
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.followup-module:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.module-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: var(--module-bg, #fafafa);
  border-bottom: 1px solid var(--module-border, #f0f0f0);
}

.module-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: var(--module-color, #333);
}

.module-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--module-color, #1890ff);
  box-shadow: 0 0 0 3px var(--module-bg, #fafafa), 0 0 0 4px var(--module-color, #1890ff);
}

.module-name {
  font-size: 15px;
  font-weight: 600;
}

.module-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 20px;
  padding: 0 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--module-color, #1890ff);
  background-color: #fff;
  border: 1px solid var(--module-border, #d9d9d9);
  border-radius: 10px;
}

.btn-add-record {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 12px;
  background-color: var(--module-color, #1890ff);
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-add-record:hover {
  opacity: 0.85;
  transform: translateY(-1px);
}

.add-icon {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
}

.module-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.record-item {
  position: relative;
  padding: 16px;
  background-color: var(--module-bg, #fafafa);
  border: 1px dashed var(--module-border, #d9d9d9);
  border-radius: 4px;
}

.record-item::before {
  content: '';
  position: absolute;
  top: 16px;
  left: -1px;
  width: 3px;
  height: 20px;
  background-color: var(--module-color, #1890ff);
  border-radius: 0 2px 2px 0;
}

.record-form-row {
  margin-bottom: 12px;
}

.record-form-row:last-child {
  margin-bottom: 0;
}

.btn-delete {
  background: none;
  border: none;
  color: #ff4d4f;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s;
}

.btn-delete:hover {
  color: #cf1322;
  text-decoration: underline;
}

.module-empty {
  padding: 24px 16px;
  text-align: center;
  font-size: 13px;
  color: #999;
  background-color: #fafafa;
}

/* ==================== 病历摘要 样式 ==================== */
.medical-records-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.medical-record-item {
  padding: 16px;
  background-color: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
}

.medical-record-item .record-form-row {
  margin-bottom: 12px;
}

.medical-record-item .record-form-row:last-child {
  margin-bottom: 0;
}

.medical-record-item label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
  margin-bottom: 6px;
  display: block;
}

.date-input-wrapper {
  position: relative;
  width: 100%;
}

.date-input-wrapper .form-input {
  padding-left: 32px;
}

.date-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: none;
}

.btn-add-inline {
  background: none;
  border: none;
  color: #1890ff;
  font-size: 14px;
  cursor: pointer;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.btn-add-inline:hover {
  text-decoration: underline;
}

.add-record-wrapper {
  justify-content: center;
  align-items: center;
}

/* 病历摘要中的 textarea-footer 左对齐字数 */
.medical-record-item .textarea-footer {
  justify-content: space-between;
}

/* 年龄：岁 + 月 */
.age-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.age-group .age-years {
  width: 80px;
  text-align: center;
}

.age-group .age-months {
  width: 72px;
}

.age-group .age-unit {
  font-size: 14px;
  color: #666;
  white-space: nowrap;
}

/* 年龄：现有系统单输入框形式 */
.age-input {
  width: 320px;
}

.age-format-tip {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
  max-width: 720px;
}

.age-error {
  font-size: 12px;
  color: #ff4d4f;
}
</style>