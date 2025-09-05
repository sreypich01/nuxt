<script setup>
const { id } = useRoute().params
const url = 'https://fakestoreapi.com/products/' + id

const { data: product } = await useFetch(url, { key: id })

definePageMeta({
  layout: 'products'
})

// Don’t throw an error during prerender
const isNotFound = computed(() => !product.value)
</script>

<template>
  <div>
    <Head>
      <Title>Nuxt Dojo | {{ product?.title || 'Not Found' }}</Title>
      <Meta name="description" :content="product?.description || 'No product found'" />
    </Head>

    <div v-if="isNotFound">
      <h1 class="text-2xl font-bold">Product not found</h1>
      <NuxtLink to="/products" class="text-blue-600 underline">Back to Products</NuxtLink>
    </div>

    <ProductDetail v-else :product="product" />
  </div>
</template>
