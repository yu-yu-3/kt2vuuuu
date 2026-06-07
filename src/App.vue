<script setup lang="ts">
import { provide, ref } from 'vue';
import type { Product } from './types';

const cart = ref<Product[]>([])

provide('cart', cart)

</script>

<template>

  <header>
    <div></div>

    <nav style="color: black;">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/products">Users</RouterLink>
      <RouterLink to="/exchange">Profile</RouterLink>

    </nav>
  </header>


  <main>
    <Transition>
      <RouterView />
    </Transition>
  </main>


  <footer></footer>

</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 10px;
}

header nav {
  display: flex;
  column-gap: 40px;
}

main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 10px;
}


</style>
