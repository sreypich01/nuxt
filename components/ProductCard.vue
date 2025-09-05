<template>
<div class="card text-center">
    <img :src="product.image" alt="product thumb" class="thumb"/>
    <p class="font-bold text-gray-500 m-4 truncate">{{ product.title }}</p>
    <nuxt-link :to="`/products/${product.id}`">
        <div class="btn my-4">View Details</div>
    </nuxt-link>
</div>
</template>
<script setup>
const {product}=defineProps(['product'])
</script>
