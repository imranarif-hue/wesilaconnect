<template>
  <n-card :class="['property-card', { 'featured': property.featured }]" hoverable>
    <div class="image-container">
      <img :src="property.image" :alt="property.title" class="property-image" />
      <div class="image-badges">
        <n-tag :type="property.purpose === 'sale' ? 'error' : 'success'" size="small" round>
          For {{ property.purpose === 'sale' ? 'Sale' : 'Rent' }}
        </n-tag>
        <n-tag v-if="property.featured" type="warning" size="small" round>
          Featured
        </n-tag>
      </div>
      <div class="image-overlay">
        <n-space justify="center" :size="10">
          <n-button circle size="small" @click.stop="saveProperty">
            <template #icon>
              <n-icon><heart-outline /></n-icon>
            </template>
          </n-button>
          <n-button circle size="small" @click.stop="shareProperty">
            <template #icon>
              <n-icon><share-outline /></n-icon>
            </template>
          </n-button>
        </n-space>
      </div>
    </div>

    <div class="property-content">
      <div class="property-header">
        <n-text class="property-price">
          <span class="currency">$</span>
          <span class="amount">{{ formatPrice(property.price) }}</span>
          <span v-if="property.purpose === 'rent'" class="period">/month</span>
        </n-text>
        <n-rate :default-value="property.rating || 4" :count="5" readonly size="small" />
      </div>

      <h3 class="property-title">{{ property.title }}</h3>
      
      <n-text class="property-location" depth="3">
        <n-icon size="14" class="location-icon"><location-outline /></n-icon>
        {{ property.location }}
      </n-text>

      <n-space class="property-features" :size="15">
        <div class="feature">
          <n-icon size="16"><bed-outline /></n-icon>
          <span>{{ property.bedrooms }} Beds</span>
        </div>
        <div class="feature">
          <n-icon size="16"><bath-outline /></n-icon>
          <span>{{ property.bathrooms }} Baths</span>
        </div>
        <div class="feature">
          <n-icon size="16"><resize-outline /></n-icon>
          <span>{{ property.area }} m²</span>
        </div>
      </n-space>

      <n-space class="property-footer" justify="space-between" align="center">
        <n-text class="listed-date" depth="3">
          <n-icon size="12"><time-outline /></n-icon>
          Listed {{ property.listedDate || '2 days ago' }}
        </n-text>
        <n-button type="success" size="small" @click="viewDetails">
          View Details
        </n-button>
      </n-space>
    </div>
  </n-card>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import {
  HeartOutline,
  ShareOutline,
  LocationOutline,
  BedOutline,

  ResizeOutline,
  TimeOutline
} from '@vicons/ionicons5'

const props = defineProps({
  property: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const message = useMessage()

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

const viewDetails = () => {
  router.push(`/property/${props.property.id}`)
}

const saveProperty = () => {
  message.success('Property saved to favorites!')
}

const shareProperty = () => {
  message.info('Share link copied to clipboard!')
}
</script>

<style scoped>
.property-card {
  transition: all 0.3s ease;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  overflow: hidden;
}

.property-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.property-card.featured {
  border: 2px solid #18a058;
}

.image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.property-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.property-card:hover .property-image {
  transform: scale(1.1);
}

.image-badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  gap: 5px;
  z-index: 1;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.image-container:hover .image-overlay {
  opacity: 1;
}

.property-content {
  padding: 16px;
}

.property-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.property-price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #18a058;
}

.currency {
  font-size: 1rem;
  margin-right: 2px;
}

.period {
  font-size: 0.9rem;
  font-weight: normal;
  color: #666;
  margin-left: 2px;
}

.property-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: #1a1a1a;
}

.property-location {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
  font-size: 0.9rem;
}

.location-icon {
  color: #18a058;
}

.property-features {
  display: flex;
  padding: 12px 0;
  border-top: 1px solid #e8e8e8;
  border-bottom: 1px solid #e8e8e8;
  margin-bottom: 12px;
}

.feature {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #666;
  font-size: 0.9rem;
}

.property-footer {
  display: flex;
  align-items: center;
}

.listed-date {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
}
</style>