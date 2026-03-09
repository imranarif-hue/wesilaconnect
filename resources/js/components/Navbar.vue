<template>
  <n-layout-header bordered class="nav-header">
    <div class="container">
      <n-space justify="space-between" align="center" :wrap="false">
        <div class="logo-section" @click="$router.push('/')">
          <n-h2 style="margin:0; color:#18a058; cursor:pointer;">
            <n-gradient-text type="success">🏠 WasilaConnect</n-gradient-text>
          </n-h2>
        </div>

        <n-space align="center" :size="20" class="nav-links">
          <n-button text @click="$router.push('/')" :class="{ 'active-route': $route.path === '/' }">
            <template #icon>
              <n-icon><home-outline /></n-icon>
            </template>
            Home
          </n-button>
          <n-button text @click="$router.push('/properties')" :class="{ 'active-route': $route.path.startsWith('/properties') }">
            <template #icon>
              <n-icon><business-outline /></n-icon>
            </template>
            Properties
          </n-button>
          <n-button text @click="$router.push('/about')" :class="{ 'active-route': $route.path === '/about' }">
            <template #icon>
              <n-icon><information-circle-outline /></n-icon>
            </template>
            About Us
          </n-button>
          <n-button text @click="$router.push('/contact')" :class="{ 'active-route': $route.path === '/contact' }">
            <template #icon>
              <n-icon><call-outline /></n-icon>
            </template>
            Contact
          </n-button>
        </n-space>

        <n-space align="center" :size="15">
          <n-button strong secondary round type="success" @click="$router.push('/post-property')">
            <template #icon>
              <n-icon><add-circle-outline /></n-icon>
            </template>
            Post Property
          </n-button>
          <n-button circle @click="toggleTheme">
            <template #icon>
              <n-icon><moon-outline v-if="!isDark" /><sunny-outline v-else /></n-icon>
            </template>
          </n-button>
          <n-avatar 
            round 
            size="medium" 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
            @click="showUserMenu = true"
            style="cursor:pointer"
          />
        </n-space>
      </n-space>
    </div>
  </n-layout-header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  HomeOutline, 
  BusinessOutline, 
  InformationCircleOutline, 
  CallOutline,
  AddCircleOutline,
  MoonOutline,
  SunnyOutline
} from '@vicons/ionicons5'

const router = useRouter()
const route = useRoute()
const isDark = ref(false)
const showUserMenu = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  // Theme toggle logic
}
</script>

<style scoped>
.nav-header {
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 15px 0;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.logo-section {
  display: flex;
  align-items: center;
}

.nav-links :deep(.n-button) {
  font-size: 16px;
  padding: 8px 12px;
}

.nav-links :deep(.active-route) {
  color: #18a058;
  font-weight: 600;
  border-bottom: 2px solid #18a058;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}
</style>