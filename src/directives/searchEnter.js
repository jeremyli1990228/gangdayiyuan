/**
 * 筛选栏 Enter 快捷查询指令
 * 用法：<div class="search-form" v-search-enter="handleSearch"> ... </div>
 * 仅在筛选容器内的输入框/下拉框按下 Enter 时触发查询
 */
const EDITABLE_TAGS = ['INPUT', 'SELECT']

export default {
  mounted(el, binding) {
    el.__searchEnterCallback = binding.value
    el.__searchEnterHandler = (event) => {
      if (event.key !== 'Enter') return
      // 中文输入法选词阶段的 Enter 不触发查询
      if (event.isComposing || event.keyCode === 229) return
      const target = event.target
      if (!target || !EDITABLE_TAGS.includes(target.tagName)) return
      if (target.disabled || target.readOnly) return
      event.preventDefault()
      if (typeof el.__searchEnterCallback === 'function') {
        el.__searchEnterCallback(event)
      }
    }
    el.addEventListener('keydown', el.__searchEnterHandler)
  },
  updated(el, binding) {
    el.__searchEnterCallback = binding.value
  },
  unmounted(el) {
    el.removeEventListener('keydown', el.__searchEnterHandler)
    delete el.__searchEnterHandler
    delete el.__searchEnterCallback
  }
}
