<template>
  <header>
    <Navbar />
    <HeroSection :heroData="headerData.hero" />
  </header>
</template>

<script setup>
  defineProps({
    headerData: Object,
  });
</script>

<style>

</style>