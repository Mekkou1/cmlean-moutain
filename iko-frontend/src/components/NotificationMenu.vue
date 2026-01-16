<template>
  <div class="notification-menu dropdown">
    <button
      class="btn btn-secondary dropdown-toggle"
      type="button"
      id="notificationMenuButton"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    >
      Notifications <span v-if="unreadCount > 0" class="badge bg-danger">{{ unreadCount }}</span>
    </button>
    <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="notificationMenuButton">
      <li v-if="notifications.length === 0" class="dropdown-item text-center text-muted">
        Aucune notification
      </li>
      <li v-for="notification in notifications" :key="notification.id" class="dropdown-item d-flex justify-content-between align-items-center" :class="{ 'bg-light': !notification.read }">
        <span @click="markRead(notification.id)" style="cursor: pointer;">{{ notification.message }}</span>
        <button class="btn btn-sm btn-outline-secondary" @click="removeNotification(notification.id)">×</button>
      </li>
      <li v-if="notifications.length > 0" class="dropdown-divider"></li>
      <li v-if="notifications.length > 0" class="dropdown-item text-center">
        <button class="btn btn-link btn-sm" @click="clearAll">Tout effacer</button>
      </li>
    </ul>
  </div>
</template>

<script>
import { useUserStore } from '../stores/user'

export default {
  name: 'NotificationMenu',
  setup() {
    const userStore = useUserStore()

    const markRead = (id) => {
      userStore.markNotificationRead(id)
    }

    const removeNotification = (id) => {
      userStore.notifications = userStore.notifications.filter(n => n.id !== id)
    }

    const clearAll = () => {
      userStore.clearNotifications()
    }

    return {
      notifications: userStore.notifications,
      unreadCount: userStore.unreadCount,
      markRead,
      removeNotification,
      clearAll
    }
  }
}
</script>

<style scoped>
.notification-menu {
  position: relative;
}
.badge {
  margin-left: 5px;
}
</style>
