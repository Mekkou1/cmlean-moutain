import { ref, onMounted, onUnmounted } from 'vue'

export function usePWAInstall() {
  const canInstall = ref(false)
  const showPrompt = ref(false)
  const deferredPrompt = ref(null)
  const isStandalone = ref(false)
  const isSubscribed = ref(false)
  const subscription = ref(null)

  // Detect if app is already installed (standalone mode)
  const checkStandalone = () => {
    isStandalone.value = window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    if (isStandalone.value) {
      canInstall.value = false
      showPrompt.value = false
    }
  }

  // Check subscription status for push notifications
  const checkSubscription = async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      isSubscribed.value = false
      return
    }
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.getSubscription()
    isSubscribed.value = sub !== null
    subscription.value = sub
  }

  const handleBeforeInstallPrompt = (e) => {
    console.log('PWA: beforeinstallprompt event fired - PWA can be installed')
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault()
    // Stash the event so it can be triggered later
    deferredPrompt.value = e
    // Update UI to notify the user they can install the PWA
    canInstall.value = true
    console.log('PWA: canInstall set to true')

    // Check if user has already dismissed the prompt
    const dismissed = localStorage.getItem('pwa-install-dismissed')
    if (!dismissed) {
      // Show prompt after a short delay
      setTimeout(() => {
        showPrompt.value = true
        console.log('PWA: showPrompt set to true')
      }, 2000) // 2 seconds delay
    } else {
      console.log('PWA: prompt previously dismissed, not showing')
    }
  }

  const handleAppInstalled = () => {
    // Hide the install prompt
    showPrompt.value = false
    canInstall.value = false
    deferredPrompt.value = null
    // Clear the dismissal flag if app was installed
    localStorage.removeItem('pwa-install-dismissed')
    checkStandalone()
  }

  const installPWA = async () => {
    if (!deferredPrompt.value) return

    // Show the install prompt
    deferredPrompt.value.prompt()
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.value.userChoice

    if (outcome === 'accepted') {
      console.log('User accepted the install prompt')
    } else {
      console.log('User dismissed the install prompt')
    }

    // Clear the deferred prompt
    deferredPrompt.value = null
    showPrompt.value = false
    checkStandalone()
  }

  const dismissPrompt = () => {
    showPrompt.value = false
    // Remember that user dismissed the prompt
    localStorage.setItem('pwa-install-dismissed', 'true')
    // Track dismissal for analytics
    trackEvent('install_prompt_dismissed')
  }

  // Personalized prompt timing based on user behavior
  const shouldShowPersonalizedPrompt = () => {
    const visits = parseInt(localStorage.getItem('pwa_visits') || '0') + 1
    localStorage.setItem('pwa_visits', visits.toString())

    const lastDismissed = localStorage.getItem('pwa-install-dismissed')
    const timeSinceDismissal = lastDismissed ? Date.now() - parseInt(lastDismissed) : Infinity

    // Show after 3 visits or 7 days since dismissal
    return visits >= 3 || timeSinceDismissal > 7 * 24 * 60 * 60 * 1000
  }

  // Subscribe to push notifications
  const subscribePush = async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      console.warn('Push messaging is not supported')
      return
    }
    const registration = await navigator.serviceWorker.ready
    try {
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array('<YOUR_PUBLIC_VAPID_KEY>')
      })
      subscription.value = sub
      isSubscribed.value = true
      // Send subscription to backend
      await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(sub)
      })
      console.log('User is subscribed to push notifications')
    } catch (err) {
      console.error('Failed to subscribe the user: ', err)
    }
  }

  // Unsubscribe from push notifications
  const unsubscribePush = async () => {
    if (!subscription.value) return
    try {
      await subscription.value.unsubscribe()
      subscription.value = null
      isSubscribed.value = false
      // Inform backend about unsubscription (optional, as expired subscriptions are cleaned up)
      console.log('User is unsubscribed from push notifications')
    } catch (err) {
      console.error('Error unsubscribing', err)
    }
  }

  // Utility to convert VAPID key
  function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4)
    const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/')
    const rawData = window.atob(base64)
    const outputArray = new Uint8Array(rawData.length)
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i)
    }
    return outputArray
  }

  onMounted(() => {
    checkStandalone()
    checkSubscription()
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
  })

  onUnmounted(() => {
    window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.removeEventListener('appinstalled', handleAppInstalled)
  })

  return {
    canInstall,
    showPrompt,
    installPWA,
    dismissPrompt,
    isStandalone,
    isSubscribed,
    subscribePush,
    unsubscribePush
  }
}
