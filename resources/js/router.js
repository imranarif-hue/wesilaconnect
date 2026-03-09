import { createRouter, createWebHistory } from "vue-router";

import Home from "./pages/Home.vue";
import PropertyList from "./pages/PropertyList.vue";
import PropertyDetails from "./pages/PropertyDetails.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/properties", component: PropertyList },
  { path: "/property/:id", component: PropertyDetails },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});