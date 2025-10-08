<template>
  <div class="layout">
    <HeaderView />
    <main class="content">
      <router-view />
    </main>
    <FooterView />
    <PWAInstallPrompt />
    <iOSInstallGuide />
    <AndroidInstallGuide />
  </div>
</template>

<script>
import HeaderView from './components/HeaderView.vue'
import FooterView from './components/FooterView.vue'
import PWAInstallPrompt from './components/PWAInstallPrompt.vue'
import iOSInstallGuide from './components/iOSInstallGuide.vue'
import AndroidInstallGuide from './components/AndroidInstallGuide.vue'

export default {
  components: { HeaderView, FooterView, PWAInstallPrompt, iOSInstallGuide, AndroidInstallGuide }
}
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(to bottom right, #f8fff8, #ffffff);
}

.content {
  flex: 1;
  padding-bottom: 2rem; /* espace pour éviter chevauchement du footer */
}
</style>
