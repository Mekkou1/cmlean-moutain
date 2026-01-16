<template>
  <div v-if="showGuide" class="android-install-guide">
    <div class="guide-overlay" @click="closeGuide"></div>
    <div class="guide-content">
      <div class="guide-header">
        <h3>Installer IKO sur Android</h3>
        <button @click="closeGuide" class="close-btn">&times;</button>
      </div>
      <div class="guide-body">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <p>Ouvrez le menu du navigateur <i class="bi bi-three-dots-vertical"></i> (points de suspension)</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <p>Sélectionnez <strong>"Ajouter à l'écran d'accueil"</strong> <i class="bi bi-house-add"></i></p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <p>Appuyez sur <strong>"Ajouter"</strong> pour confirmer</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">4</div>
          <div class="step-content">
            <p>L'application IKO sera maintenant sur votre écran d'accueil !</p>
          </div>
        </div>
      </div>
      <div class="guide-footer">
        <button @click="closeGuide" class="btn btn-primary">Compris !</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'AndroidInstallGuide',
  setup() {
    const showGuide = ref(false)

    const isAndroid = () => {
      return /Android/i.test(navigator.userAgent)
    }

    const isInStandaloneMode = () => {
      return window.matchMedia('(display-mode: standalone)').matches
    }

    const shouldShowGuide = () => {
      return isAndroid() && !isInStandaloneMode() && !localStorage.getItem('android-guide-dismissed')
    }

    const showInstallGuide = () => {
      if (shouldShowGuide()) {
        // Delay to avoid showing immediately on page load
        setTimeout(() => {
          showGuide.value = true
        }, 3000)
      }
    }

    const closeGuide = () => {
      showGuide.value = false
      localStorage.setItem('android-guide-dismissed', 'true')
    }

    onMounted(() => {
      showInstallGuide()
    })

    return {
      showGuide,
      closeGuide
    }
  }
}
</script>

<style scoped>
.android-install-guide {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.guide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
}

.guide-content {
  position: relative;
  background: white;
  border-radius: 12px;
  max-width: 90%;
  max-height: 80%;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.guide-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.guide-header h3 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
}

.guide-body {
  padding: 20px;
}

.step {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;
}

.step-number {
  width: 30px;
  height: 30px;
  background: #4CAF50;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 15px;
  flex-shrink: 0;
}

.step-content p {
  margin: 0;
  line-height: 1.5;
  color: #555;
}

.step-content i {
  color: #4CAF50;
  margin: 0 5px;
}

.guide-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  text-align: center;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.btn-primary {
  background: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background: #45a049;
}
</style>
