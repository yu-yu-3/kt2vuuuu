import { createRouter, createWebHistory } from "vue-router";
import IndexPage from "./pages/IndexPage.vue";
import ProductsPage from "./pages/ProductsPage.vue";

import ExchangePage from "./pages/ExchangePage.vue";


import Authorization from "./pages/Authorization.vue";


const routes = [
    { path: '/', component: IndexPage },
    { path: '/products', component: ProductsPage },
    { path: '/exchange', component: ExchangePage },

    { path: '/auth', component: Authorization},
  
]

export const router = createRouter({
    history: createWebHistory(),
    // routes: routes  
    routes
})