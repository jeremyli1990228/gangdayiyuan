/**
 * 筛选栏 Enter 快捷查询指令
 * 用法：<div class="search-form" v-search-enter="handleSearch"> ... </div>
 * 仅在筛选容器内的输入框/下拉框按下 Enter 时触发查询
 * 中文输入法保护：选词/上屏阶段的回车不触发查询
 */
const EDITABLE_TAGS = ['INPUT', 'SELECT']
// 上屏后紧跟回车的忽略窗口：Safari 等内核 compositionend 先于 keydown，且此时 isComposing 已为 false
const COMPOSITION_GUARD_MS = 120

export default {
  mounted(el, binding) {
    el.__searchEnterCallback = binding.value
    el.__composing = false
    el.__compositionEndAt = 0

    // 输入法组合输入开始
    el.__onCompositionStart = () => {
      el.__composing = true
    }
    // 组合输入结束（文字上屏），记录时间点
    el.__onCompositionEnd = () => {
      el.__composing = false
      el.__compositionEndAt = Date.now()
    }

    el.__searchEnterHandler = (event) => {
      if (event.key !== 'Enter') return
      // 1) 标准组合态判断 2) 部分输入法只给 keyCode 229（VK_PROCESSKEY） 3) 自行记录的组合态
      if (event.isComposing || event.keyCode === 229 || el.__composing) return
      // 4) 文字刚上屏后紧跟的回车：属于选词/上屏动作，不触发查询
      if (Date.now() - el.__compositionEndAt < COMPOSITION_GUARD_MS) return

      const target = event.target
      if (!target || !EDITABLE_TAGS.includes(target.tagName)) return
      if (target.disabled || target.readOnly) return
      event.preventDefault()
      if (typeof el.__searchEnterCallback === 'function') {
        el.__searchEnterCallback(event)
      }
    }

    el.addEventListener('compositionstart', el.__onCompositionStart)
    el.addEventListener('compositionend', el.__onCompositionEnd)
    el.addEventListener('keydown', el.__searchEnterHandler)
  },
  updated(el, binding) {
    el.__searchEnterCallback = binding.value
  },
  unmounted(el) {
    el.removeEventListener('compositionstart', el.__onCompositionStart)
    el.removeEventListener('compositionend', el.__onCompositionEnd)
    el.removeEventListener('keydown', el.__searchEnterHandler)
    delete el.__onCompositionStart
    delete el.__onCompositionEnd
    delete el.__searchEnterHandler
    delete el.__searchEnterCallback
    delete el.__composing
    delete el.__compositionEndAt
  }
}
