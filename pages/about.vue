<template>
  <div>
    <h1>About Page</h1>
    <p>This is the about page content.</p>
    <p>{{ data }}</p>
  </div>
</template>
<script setup>
const { data } = await useFetch('/api/currency/GBP')
</script>