import { ref, onMounted } from 'vue'

export function usePWAAnalytics() {
  const analyticsData = ref({
    installPromptShown: false,
    installPromptAccepted: false,
    installPromptDismissed: false,
    appInstalled: false,
    pushNotificationsEnabled: false,
    offlineUsage: false,
    cacheHits: 0,
    cacheMisses: 0,
    pageViews: 0,
    sessionDuration: 0,
    deviceType: '',
    userAgent: '',
    screenSize: '',
    connectionType: '',
    isStandalone: false
  })

  const trackEvent = (eventName, eventData = {}) => {
    const event = {
      event: eventName,
      timestamp: Date.now(),
      data: eventData,
      sessionId: getSessionId(),
      userId: getUserId()
    }

    // Store locally for offline analytics
    storeEventLocally(event)

    // Send to analytics service if online
    if (navigator.onLine) {
      sendToAnalytics(event)
    }

    console.log('PWA Analytics:', eventName, eventData)
  }

  const trackPageView = (page) => {
    analyticsData.value.pageViews++
    trackEvent('page_view', { page, timestamp: Date.now() })
  }

  const trackInstallPrompt = () => {
    analyticsData.value.installPromptShown = true
    trackEvent('install_prompt_shown')
  }

  const trackInstallAccepted = () => {
    analyticsData.value.installPromptAccepted = true
    trackEvent('install_prompt_accepted')
  }

  const trackInstallDismissed = () => {
    analyticsData.value.installPromptDismissed = true
    trackEvent('install_prompt_dismissed')
  }

  const trackAppInstalled = () => {
    analyticsData.value.appInstalled = true
    trackEvent('app_installed')
  }

  const trackPushEnabled = () => {
    analyticsData.value.pushNotificationsEnabled = true
    trackEvent('push_notifications_enabled')
  }

  const trackOfflineUsage = () => {
    analyticsData.value.offlineUsage = true
    trackEvent('offline_usage')
  }

  const trackCacheHit = () => {
    analyticsData.value.cacheHits++
    trackEvent('cache_hit')
  }

  const trackCacheMiss = () => {
    analyticsData.value.cacheMisses++
    trackEvent('cache_miss')
  }

  const trackSessionStart = () => {
    trackEvent('session_start', {
      deviceType: getDeviceType(),
      userAgent: navigator.userAgent,
      screenSize: `${screen.width}x${screen.height}`,
      connectionType: getConnectionType(),
      isStandalone: window.matchMedia('(display-mode: standalone)').matches
    })
  }

  const trackSessionEnd = (duration) => {
    analyticsData.value.sessionDuration = duration
    trackEvent('session_end', { duration })
  }

  const getSessionId = () => {
    let sessionId = localStorage.getItem('pwa_session_id')
    if (!sessionId) {
      sessionId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('pwa_session_id', sessionId)
    }
    return sessionId
  }

  const getUserId = () => {
    let userId = localStorage.getItem('pwa_user_id')
    if (!userId) {
      userId = 'user_' + Date.now().toString() + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('pwa_user_id', userId)
    }
    return userId
  }

  const getDeviceType = () => {
    const ua = navigator.userAgent
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      return 'tablet'
    }
    if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
      return 'mobile'
    }
    return 'desktop'
  }

  const getConnectionType = () => {
    if ('connection' in navigator) {
      return navigator.connection.effectiveType || 'unknown'
    }
    return 'unknown'
  }

  const storeEventLocally = (event) => {
    const events = JSON.parse(localStorage.getItem('pwa_analytics_events') || '[]')
    events.push(event)
    // Keep only last 100 events to avoid storage overflow
    if (events.length > 100) {
      events.shift()
    }
    localStorage.setItem('pwa_analytics_events', JSON.stringify(events))
  }

  const sendToAnalytics = async (event) => {
    try {
      // Send to your analytics endpoint
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(event)
      })
    } catch (error) {
      console.warn('Failed to send analytics event:', error)
    }
  }

  const sendStoredEvents = async () => {
    const events = JSON.parse(localStorage.getItem('pwa_analytics_events') || '[]')
    if (events.length > 0 && navigator.onLine) {
      try {
        await fetch('/api/analytics/batch', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ events })
        })
        localStorage.removeItem('pwa_analytics_events')
      } catch (error) {
        console.warn('Failed to send stored analytics events:', error)
      }
    }
  }

  // Send stored events when coming back online
  window.addEventListener('online', sendStoredEvents)

  onMounted(() => {
    trackSessionStart()

    // Track when user goes offline/online
    window.addEventListener('offline', () => trackOfflineUsage())
    window.addEventListener('online', () => trackEvent('came_online'))

    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        trackEvent('page_hidden')
      } else {
        trackEvent('page_visible')
      }
    })
  })

  return {
    analyticsData,
    trackEvent,
    trackPageView,
    trackInstallPrompt,
    trackInstallAccepted,
    trackInstallDismissed,
    trackAppInstalled,
    trackPushEnabled,
    trackOfflineUsage,
    trackCacheHit,
    trackCacheMiss,
    trackSessionEnd,
    sendStoredEvents
  }
}
