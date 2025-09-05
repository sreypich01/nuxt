<template>
    <div class="card">
        <div class="grid grid-cols-2 gap-10">
            <div class="p-7">
                <img :src="product.image" alt="product image" class="mx-auto my-7">
            </div>
            <div class="p-7">
                <h2 class="text-4xl my-7">{{ product.title }}</h2>
                <p class="text-xl">Price - ${{ product.price }}</p>
                <h3 class="font-bold border-b-2">Description:</h3>
                <p class="my-4">{{ product.description }}</p>
                <button class="btn flex">
                    <i class="material-icons mr-2">add_shopping_cart</i>
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    </div>
</template>
<script setup>
const {product} = defineProps(['product'])
</script>