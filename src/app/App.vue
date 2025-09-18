<script setup lang="ts">
import HomePage from '../pages/HomePage/HomePage.vue';
import Footer from '../widgets/Footer/ui/Footer.vue';
import Header from '../widgets/Header/ui/Header.vue';
</script>

<template>
  <div id="app" class="app">
    <Header />
    <main class="content">
      <HomePage/>
    </main>
    <Footer />
  </div>
</template>

<style scoped>

</style>
