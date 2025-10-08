<template>
  <div v-if="showPrompt" class="pwa-install-modal-overlay" @click="dismissPrompt">
    <div class="pwa-install-modal" @click.stop>
      <div class="pwa-install-header">
        <div class="pwa-install-icon">
          <img src="@/assets/images/logo-iko.jpg" alt="IKO Logo" class="logo-icon" />
        </div>
        <div class="pwa-install-content">
          <h3>Installer IKO</h3>
          <p>Découvrez nos jus directement sur votre appareil !</p>
        </div>
      </div>

      <div class="pwa-install-features">
        <div class="feature">
          <i class="bi bi-lightning-charge"></i>
          <span>Rapide et fluide</span>
        </div>
        <div class="feature">
          <i class="bi bi-wifi-off"></i>
          <span>Fonctionne hors ligne</span>
        </div>
        <div class="feature">
          <i class="bi bi-bell"></i>
          <span>Notifications push</span>
        </div>
      </div>

      <div class="pwa-install-actions">
        <button class="btn btn-outline-secondary" @click="dismissPrompt">
          Plus tard
        </button>
        <button class="btn btn-success" @click="installPWA">
          <i class="bi bi-download"></i>
          Installer
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { usePWAInstall } from '../composables/usePWAInstall.js'

export default {
  name: 'PWAInstallPrompt',
  setup() {
    const { showPrompt, installPWA, dismissPrompt } = usePWAInstall()

    return {
      showPrompt,
      installPWA,
      dismissPrompt
    }
  }
}
</script>

<style scoped>
.pwa-install-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.pwa-install-modal {
  background: white;
  border-radius: 12px;
  padding: 0;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.pwa-install-header {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
}

.pwa-install-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4CAF50, #45a049);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
}

.logo-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.pwa-install-content h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #212529;
}

.pwa-install-content p {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}

.pwa-install-features {
  padding: 1.5rem;
  display: flex;
  justify-content: space-around;
  border-bottom: 1px solid #e9ecef;
}

.feature {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  flex: 1;
}

.feature i {
  font-size: 1.5rem;
  color: #4CAF50;
  margin-bottom: 0.5rem;
}

.feature span {
  font-size: 0.8rem;
  color: #6c757d;
  font-weight: 500;
}

.pwa-install-actions {
  padding: 1.5rem;
  display: flex;
  gap: 0.75rem;
}

.pwa-install-actions .btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-outline-secondary {
  border-color: #dee2e6;
  color: #6c757d;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  border-color: #adb5bd;
}

.btn-success {
  background: #4CAF50;
  border-color: #4CAF50;
}

.btn-success:hover {
  background: #45a049;
  border-color: #45a049;
  transform: translateY(-1px);
}

.btn-success i {
  margin-right: 0.5rem;
}

/* Mobile responsive */
@media (max-width: 480px) {
  .pwa-install-modal {
    margin: 1rem;
    max-width: none;
  }

  .pwa-install-header {
    padding: 1rem;
  }

  .pwa-install-features {
    padding: 1rem;
  }

  .pwa-install-actions {
    padding: 1rem;
    flex-direction: column;
  }

  .pwa-install-actions .btn {
    width: 100%;
  }
}
</style>
