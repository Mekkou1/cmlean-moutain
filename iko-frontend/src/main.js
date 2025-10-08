import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useUserStore } from './stores/user.js'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

const userStore = useUserStore()
userStore.initializeAuth()

app.mount('#app')

// PWA Service Worker Registration with background updates
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration)

        // Check for updates in background
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content is available, show non-intrusive notification
                showUpdateNotification()
              }
            })
          }
        })

        // Check for updates periodically
        setInterval(() => {
          registration.update()
        }, 60 * 60 * 1000) // Check every hour
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError)
      })
  })
}

// Function to show update notification
function showUpdateNotification() {
  const updateToast = document.createElement('div')
  updateToast.id = 'pwa-update-toast'
  updateToast.innerHTML = `
    <div class="toast show position-fixed bottom-0 end-0 m-3" role="alert">
      <div class="toast-header">
        <strong class="me-auto">Mise à jour disponible</strong>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body">
        Une nouvelle version de l'application est disponible.
        <div class="mt-2 pt-2 border-top">
          <button type="button" class="btn btn-primary btn-sm me-2" onclick="applyUpdate()">Actualiser</button>
          <button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="toast">Plus tard</button>
        </div>
      </div>
    </div>
  `
  document.body.appendChild(updateToast)

  // Auto-remove after 10 seconds
  setTimeout(() => {
    if (updateToast.parentNode) {
      updateToast.remove()
    }
  }, 10000)
}

// Function to apply update
function applyUpdate() {
  window.location.reload()
}
