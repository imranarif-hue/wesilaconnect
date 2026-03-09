<template>
<div class="container">

<n-space vertical size="large">
<h1>All Properties</h1>

<n-grid :cols="3" :x-gap="20" :y-gap="20" style="margin-top:20px">
<n-grid-item v-for="property in properties" :key="property.id">
<PropertyCard :property="property"/>
</n-grid-item>
</n-grid>
</n-space>

</div>
</template>

<script>
import PropertyCard from "../components/PropertyCard.vue";

export default {
components:{PropertyCard},
setup(){
  const properties=[];
  for(let i=1;i<=30;i++){
    properties.push({
      id:i,
      title:"Property "+i,
      location:"City "+i,
      price:Math.floor(Math.random()*1000000)+1000,
      bedrooms:Math.floor(Math.random()*5)+1,
      bathrooms:Math.floor(Math.random()*3)+1,
      area:Math.floor(Math.random()*500)+50,
      image:"https://source.unsplash.com/400x300/?house,"+i,
      purpose:i%2===0?"sale":"rent"
    })
  }
  return { properties };
}
}
</script>

<style scoped>
.container{max-width:1200px;margin:auto;padding:30px;}
</style>