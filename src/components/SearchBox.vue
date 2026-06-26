<script setup >
import { ref } from 'vue'
const emits = defineEmits(['updateSearchText', 'clearSearch'])
const text = ref('')
function updateSearchText() {
    emits('updateSearchText', text.value.toLowerCase())
}
function select(element) {
    text.value = element
    emits('clearSearch')
}
defineProps({
    products: Array
})
</script>

<template>


<input type="text" @input="updateSearchText" v-model="text">
<div class="result">
    <div class="product" v-for="product in products" :key="product.id">
        <p @click="select(product.name)"> {{ products }} </p>
    </div>
    <p v-show="products.length === 0 && text !== ''">Brak produktu o podane nazwie</p>
</div>


</template>

<style scoped>


  
</style>
