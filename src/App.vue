<template>
  <div>
    <NavBar />
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>

</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>

<style>
h1 {
  color: #42b883;
}
</style>
