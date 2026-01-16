import { ref } from 'vue'
import { usePWAInstall } from '../composables/usePWAInstall.js'
import { mount } from '@vue/test-utils'
import PWAInstallPrompt from '../components/PWAInstallPrompt.vue'

describe('usePWAInstall composable', () => {
  let beforeInstallPromptEvent

  beforeEach(() => {
    beforeInstallPromptEvent = new Event('beforeinstallprompt')
    beforeInstallPromptEvent.preventDefault = jest.fn()
    beforeInstallPromptEvent.prompt = jest.fn()
    beforeInstallPromptEvent.userChoice = Promise.resolve({ outcome: 'accepted' })
    localStorage.clear()
  })

  test('should set canInstall and showPrompt on beforeinstallprompt event', async () => {
    const { canInstall, showPrompt } = usePWAInstall()
    window.dispatchEvent(beforeInstallPromptEvent)
    await new Promise(r => setTimeout(r, 2100)) // wait for timeout
    expect(canInstall.value).toBe(true)
    expect(showPrompt.value).toBe(true)
  })

  test('should dismiss prompt and set localStorage flag', () => {
    const { showPrompt, dismissPrompt } = usePWAInstall()
    showPrompt.value = true
    dismissPrompt()
    expect(showPrompt.value).toBe(false)
    expect(localStorage.getItem('pwa-install-dismissed')).toBe('true')
  })

  test('should call prompt and handle user choice on installPWA', async () => {
    const { installPWA, canInstall } = usePWAInstall()
    canInstall.value = true
    beforeInstallPromptEvent.prompt = jest.fn()
    beforeInstallPromptEvent.userChoice = Promise.resolve({ outcome: 'accepted' })
    window.dispatchEvent(beforeInstallPromptEvent)
    await installPWA()
    expect(beforeInstallPromptEvent.prompt).toHaveBeenCalled()
  })
})

describe('PWAInstallPrompt component', () => {
  test('renders and reacts to showPrompt', async () => {
    const wrapper = mount(PWAInstallPrompt)
    expect(wrapper.find('.pwa-install-modal-overlay').exists()).toBe(false)
    // Simulate showPrompt true
    wrapper.vm.showPrompt = true
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.pwa-install-modal-overlay').exists()).toBe(true)
  })
})
