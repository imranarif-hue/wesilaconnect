<template>
  <n-layout-footer class="footer">
    <div class="container">
      <n-grid :cols="4" :x-gap="40" :y-gap="30">
        <n-grid-item>
          <div class="footer-section">
            <n-h3 style="margin-bottom: 20px; color: #18a058"
              >🏠 WasilaConnect</n-h3
            >
            <n-text depth="3">
              Your trusted partner in finding the perfect property. We connect
              you with your dream home or investment opportunity.
            </n-text>
            <n-space class="social-links" :size="15" style="margin-top: 20px">
              <n-button circle size="small" @click="openSocial('facebook')">
                <template #icon
                  ><n-icon><logo-facebook /></n-icon
                ></template>
              </n-button>
              <n-button circle size="small" @click="openSocial('twitter')">
                <template #icon
                  ><n-icon><logo-twitter /></n-icon
                ></template>
              </n-button>
              <n-button circle size="small" @click="openSocial('instagram')">
                <template #icon
                  ><n-icon><logo-instagram /></n-icon
                ></template>
              </n-button>
              <n-button circle size="small" @click="openSocial('linkedin')">
                <template #icon
                  ><n-icon><logo-linkedin /></n-icon
                ></template>
              </n-button>
            </n-space>
          </div>
        </n-grid-item>

        <n-grid-item>
          <div class="footer-section">
            <n-h4 style="margin-bottom: 20px">Quick Links</n-h4>
            <n-space vertical :size="12">
              <n-button text @click="$router.push('/about')">About Us</n-button>
              <n-button text @click="$router.push('/properties')"
                >Properties</n-button
              >
              <n-button text @click="$router.push('/contact')"
                >Contact</n-button
              >
              <n-button text @click="$router.push('/careers')"
                >Careers</n-button
              >
            </n-space>
          </div>
        </n-grid-item>

        <n-grid-item>
          <div class="footer-section">
            <n-h4 style="margin-bottom: 20px">Property Types</n-h4>
            <n-space vertical :size="12">
              <n-button text @click="filterByType('apartment')"
                >Apartments</n-button
              >
              <n-button text @click="filterByType('villa')">Villas</n-button>
              <n-button text @click="filterByType('house')">Houses</n-button>
              <n-button text @click="filterByType('commercial')"
                >Commercial</n-button
              >
            </n-space>
          </div>
        </n-grid-item>

        <n-grid-item>
          <div class="footer-section">
            <n-h4 style="margin-bottom: 20px">Contact Info</n-h4>
            <n-space vertical :size="15">
              <n-space align="center" :size="10">
                <n-icon size="18" color="#18a058"><location-outline /></n-icon>
                <n-text
                  >123 Business Ave, Suite 100<br />New York, NY 10001</n-text
                >
              </n-space>
              <n-space align="center" :size="10">
                <n-icon size="18" color="#18a058"><call-outline /></n-icon>
                <n-text>+1 (555) 123-4567</n-text>
              </n-space>
              <n-space align="center" :size="10">
                <n-icon size="18" color="#18a058"><mail-outline /></n-icon>
                <n-text>info@wasilaconnect.com</n-text>
              </n-space>
            </n-space>
          </div>
        </n-grid-item>
      </n-grid>

      <n-divider />

      <n-space justify="space-between" align="center" class="copyright">
        <n-text depth="3">
          © {{ currentYear }} WasilaConnect. All Rights Reserved.
        </n-text>
        <n-space :size="20">
          <n-button text size="small" @click="$router.push('/privacy')"
            >Privacy Policy</n-button
          >
          <n-button text size="small" @click="$router.push('/terms')"
            >Terms of Service</n-button
          >
          <n-button text size="small" @click="$router.push('/sitemap')"
            >Sitemap</n-button
          >
        </n-space>
      </n-space>
    </div>
  </n-layout-footer>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  LogoFacebook,
  LogoTwitter,
  LogoInstagram,
  LogoLinkedin,
  LocationOutline,
  CallOutline,
  MailOutline,
} from "@vicons/ionicons5";

const router = useRouter();
const currentYear = ref(new Date().getFullYear());

const openSocial = (platform) => {
  const urls = {
    facebook: "https://facebook.com/wasilaconnect",
    twitter: "https://twitter.com/wasilaconnect",
    instagram: "https://instagram.com/wasilaconnect",
    linkedin: "https://linkedin.com/company/wasilaconnect",
  };
  window.open(urls[platform], "_blank");
};

const filterByType = (type) => {
  router.push({ path: "/properties", query: { type } });
};
</script>

<style scoped>
.footer {
  background: #1a1a1a;
  color: white;
  padding: 50px 0 20px;
  margin-top: 50px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-section :deep(.n-text) {
  color: #999;
  line-height: 1.6;
}

.footer-section :deep(.n-button) {
  color: #999;
}

.footer-section :deep(.n-button:hover) {
  color: #18a058;
}

.social-links :deep(.n-button) {
  background: #333;
  border: none;
}

.social-links :deep(.n-button:hover) {
  background: #18a058;
}

.copyright {
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer :deep(.n-grid) {
    grid-template-columns: 1fr !important;
    gap: 30px !important;
  }

  .copyright {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
}
</style>