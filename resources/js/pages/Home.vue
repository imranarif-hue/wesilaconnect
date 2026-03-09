<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <n-h1 class="hero-title">
          Find Your Dream<br>
          <n-gradient-text type="success">Property Today</n-gradient-text>
        </n-h1>
        <n-p class="hero-subtitle">
          Discover thousands of properties for sale and rent across the United States.
          Your perfect home is just a click away.
        </n-p>
        
        <n-space :size="15" class="hero-search">
          <n-input 
            v-model:value="searchQuery" 
            placeholder="Enter city, neighborhood, or ZIP code"
            size="large"
            style="width: 400px"
          >
            <template #prefix>
              <n-icon><search-outline /></n-icon>
            </template>
          </n-input>
          <n-button type="success" size="large" @click="searchProperties">
            Search Properties
          </n-button>
        </n-space>

        <n-space :size="40" class="stats">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </n-space>
      </div>
    </section>

    <!-- Property Types Section -->
    <section class="container section">
      <n-h2 class="section-title">Browse by Property Type</n-h2>
      <n-p class="section-subtitle">Find your perfect property from our extensive collection</n-p>
      
      <n-grid :cols="4" :x-gap="20" :y-gap="20">
        <n-grid-item v-for="type in propertyTypes" :key="type.name">
          <n-card class="property-type-card" hoverable @click="filterByType(type.slug)">
            <div class="type-icon">
              <n-icon :size="40" :color="type.color">
                <component :is="type.icon" />
              </n-icon>
            </div>
            <h3>{{ type.name }}</h3>
            <n-text depth="3">{{ type.count }} properties</n-text>
          </n-card>
        </n-grid-item>
      </n-grid>
    </section>

    <!-- Featured Properties -->
    <section class="container section">
      <n-h2 class="section-title">Featured Properties</n-h2>
      <n-p class="section-subtitle">Hand-picked properties by our experts</n-p>

      <n-tabs type="line" default-value="all" class="property-tabs">
        <n-tab-pane name="all" tab="All">
          <n-grid :cols="3" :x-gap="20" :y-gap="20">
            <n-grid-item v-for="property in featuredProperties" :key="property.id">
              <property-card :property="property" />
            </n-grid-item>
          </n-grid>
        </n-tab-pane>
        <n-tab-pane name="sale" tab="For Sale">
          <n-grid :cols="3" :x-gap="20" :y-gap="20">
            <n-grid-item v-for="property in saleProperties" :key="property.id">
              <property-card :property="property" />
            </n-grid-item>
          </n-grid>
        </n-tab-pane>
        <n-tab-pane name="rent" tab="For Rent">
          <n-grid :cols="3" :x-gap="20" :y-gap="20">
            <n-grid-item v-for="property in rentProperties" :key="property.id">
              <property-card :property="property" />
            </n-grid-item>
          </n-grid>
        </n-tab-pane>
      </n-tabs>

      <div class="view-all">
        <n-button type="success" ghost @click="$router.push('/properties')">
          View All Properties
          <template #icon>
            <n-icon><arrow-forward-outline /></n-icon>
          </template>
        </n-button>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-us-section">
      <div class="container">
        <n-h2 class="section-title text-center">Why Choose WasilaConnect?</n-h2>
        
        <n-grid :cols="3" :x-gap="30">
          <n-grid-item v-for="feature in features" :key="feature.title">
            <n-card class="feature-card" :bordered="false">
              <div class="feature-icon">
                <n-icon :size="48" color="#18a058">
                  <component :is="feature.icon" />
                </n-icon>
              </div>
              <h3>{{ feature.title }}</h3>
              <n-p>{{ feature.description }}</n-p>
            </n-card>
          </n-grid-item>
        </n-grid>
      </div>
    </section>

    <!-- Popular Locations -->
    <section class="container section">
      <n-h2 class="section-title">Popular Locations</n-h2>
      <n-p class="section-subtitle">Explore properties in top cities</n-p>

      <n-grid :cols="3" :x-gap="20" :y-gap="20">
        <n-grid-item v-for="location in popularLocations" :key="location.city">
          <n-card class="location-card" hoverable @click="searchByLocation(location.city)">
            <img :src="location.image" class="location-image" />
            <div class="location-overlay">
              <h3>{{ location.city }}</h3>
              <p>{{ location.count }} properties</p>
            </div>
          </n-card>
        </n-grid-item>
      </n-grid>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section">
      <div class="container">
        <n-h2 class="section-title text-center">What Our Clients Say</n-h2>
        
        <n-carousel :autoplay="true" :interval="5000" dot-placement="bottom">
          <n-carousel-item v-for="testimonial in testimonials" :key="testimonial.id">
            <n-card class="testimonial-card">
              <n-avatar 
                :src="testimonial.avatar" 
                size="large" 
                round 
                class="testimonial-avatar"
              />
              <n-rate :default-value="5" readonly :size="20" />
              <n-p class="testimonial-text">"{{ testimonial.text }}"</n-p>
              <h4>{{ testimonial.name }}</h4>
              <n-text depth="3">{{ testimonial.role }}</n-text>
            </n-card>
          </n-carousel-item>
        </n-carousel>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container text-center">
        <n-h2>Ready to Find Your Dream Home?</n-h2>
        <n-p>Join thousands of satisfied customers who found their perfect property with us</n-p>
        <n-space justify="center" :size="20">
          <n-button type="success" size="large" @click="$router.push('/properties')">
            Browse Properties
          </n-button>
          <n-button ghost type="success" size="large" @click="$router.push('/post-property')">
            List Your Property
          </n-button>
        </n-space>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PropertyCard from '../components/PropertyCard.vue'
import {
  SearchOutline,
  HomeOutline,
  BusinessOutline,
  CarOutline,
  WaterOutline,
  ArrowForwardOutline,
  TimeOutline,
  ShieldCheckmarkOutline,
  WalletOutline,
  LocationOutline
} from '@vicons/ionicons5'

const router = useRouter()
const searchQuery = ref('')

const stats = ref([
  { value: '10,000+', label: 'Properties' },
  { value: '5,000+', label: 'Happy Clients' },
  { value: '50+', label: 'Cities' },
  { value: '24/7', label: 'Support' }
])

const propertyTypes = ref([
  { name: 'Apartments', slug: 'apartment', count: '2,500+', icon: 'BusinessOutline', color: '#18a058' },
  { name: 'Villas', slug: 'villa', count: '1,200+', icon: 'HomeOutline', color: '#f39c12' },
  { name: 'Houses', slug: 'house', count: '3,000+', icon: 'HomeOutline', color: '#3498db' },
  { name: 'Commercial', slug: 'commercial', count: '800+', icon: 'BusinessOutline', color: '#e74c3c' }
])

const features = ref([
  {
    icon: 'ShieldCheckmarkOutline',
    title: 'Secure Transactions',
    description: 'Your safety is our priority. All transactions are encrypted and secure.'
  },
  {
    icon: 'WalletOutline',
    title: 'Best Prices',
    description: 'Get the best market prices with our expert negotiation and market analysis.'
  },
  {
    icon: 'TimeOutline',
    title: '24/7 Support',
    description: 'Round-the-clock customer support to assist you at every step.'
  }
])

const popularLocations = ref([
  {
    city: 'New York',
    count: '1,234',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600'
  },
  {
    city: 'Los Angeles',
    count: '987',
    image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3a8?w=600'
  },
  {
    city: 'Miami',
    count: '756',
    image: 'https://images.unsplash.com/photo-1506966953602-c20cc11bba75?w=600'
  },
  {
    city: 'Chicago',
    count: '654',
    image: 'https://images.unsplash.com/photo-1494522358652-f30e61a60313?w=600'
  },
  {
    city: 'San Francisco',
    count: '543',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600'
  },
  {
    city: 'Seattle',
    count: '432',
    image: 'https://images.unsplash.com/photo-1502175353174-a5a5f2e5f8c9?w=600'
  }
])

const testimonials = ref([
  {
    id: 1,
    name: 'John Smith',
    role: 'Home Buyer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    text: 'WasilaConnect made finding our dream home so easy. The platform is intuitive and the agents were incredibly helpful.'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Property Investor',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    text: 'I\'ve used many real estate platforms, but WasilaConnect stands out. Great selection of properties and excellent customer service.'
  },
  {
    id: 3,
    name: 'Michael Brown',
    role: 'First-time Buyer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    text: 'As a first-time buyer, I was nervous. The team guided me through every step and I couldn\'t be happier with my new home.'
  }
])

const featuredProperties = ref([
  {
    id: 1,
    title: 'Luxury Beachfront Villa',
    location: 'Miami Beach, FL',
    price: 1250000,
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    purpose: 'sale',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600'
  },
  {
    id: 2,
    title: 'Modern Downtown Apartment',
    location: 'New York, NY',
    price: 3500,
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    purpose: 'rent',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600'
  },
  {
    id: 3,
    title: 'Mountain View Cabin',
    location: 'Aspen, CO',
    price: 850000,
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
    purpose: 'sale',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600'
  },
  {
    id: 4,
    title: 'Luxury Penthouse',
    location: 'Los Angeles, CA',
    price: 2500000,
    bedrooms: 4,
    bathrooms: 4,
    area: 400,
    purpose: 'sale',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600'
  },
  {
    id: 5,
    title: 'Cozy Studio Apartment',
    location: 'Chicago, IL',
    price: 1800,
    bedrooms: 1,
    bathrooms: 1,
    area: 60,
    purpose: 'rent',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600'
  },
  {
    id: 6,
    title: 'Waterfront Property',
    location: 'Seattle, WA',
    price: 1950000,
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    purpose: 'sale',
    image: 'https://images.unsplash.com/photo-1505846951821-e25bacb2e81d?w=600'
  }
])

const saleProperties = featuredProperties.value.filter(p => p.purpose === 'sale')
const rentProperties = featuredProperties.value.filter(p => p.purpose === 'rent')

const searchProperties = () => {
  if (searchQuery.value) {
    router.push({ path: '/properties', query: { search: searchQuery.value } })
  } else {
    router.push('/properties')
  }
}

const filterByType = (type) => {
  router.push({ path: '/properties', query: { type } })
}

const searchByLocation = (city) => {
  router.push({ path: '/properties', query: { location: city } })
}
</script>

<style scoped>
.home-page {
  width: 100%;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 100px 20px;
  text-align: center;
  margin-bottom: 60px;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: white;
}

.hero-subtitle {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto 30px;
  opacity: 0.9;
}

.hero-search {
  justify-content: center;
  margin-bottom: 40px;
}

.stats {
  justify-content: center;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  opacity: 0.8;
  font-size: 0.9rem;
}

.section {
  padding: 60px 20px;
}

.property-type-card {
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s;
}

.property-type-card:hover {
  transform: translateY(-5px);
}

.type-icon {
  margin-bottom: 15px;
}

.property-tabs {
  margin-bottom: 30px;
}

.view-all {
  text-align: center;
  margin-top: 40px;
}

.why-us-section {
  background-color: #f8f9fa;
  padding: 60px 0;
}

.feature-card {
  text-align: center;
  background: transparent;
}

.feature-icon {
  margin-bottom: 20px;
}

.location-card {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  padding: 0;
}

.location-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s;
}

.location-card:hover .location-image {
  transform: scale(1.1);
}

.location-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  color: white;
  padding: 20px;
}

.testimonials-section {
  background-color: #f8f9fa;
  padding: 60px 0;
}

.testimonial-card {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  padding: 40px;
}

.testimonial-avatar {
  margin: 0 auto 20px;
}

.testimonial-text {
  font-size: 1.1rem;
  font-style: italic;
  margin: 20px 0;
}

.cta-section {
  background: linear-gradient(135deg, #18a058 0%, #1eb76b 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.cta-section p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.text-center {
  text-align: center;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-search {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-search .n-input {
    width: 100% !important;
  }
  
  .stats {
    flex-direction: column;
    gap: 20px;
  }
}
</style>