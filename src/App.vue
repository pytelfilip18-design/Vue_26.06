<script setup >
import { ref } from 'vue'
import SearchBox from './components/SearchBox.vue';
import { useFunctions } from './useProductSearch.js';
const { searchProducts,names, clearSearch, filter, updateSearchText} = useFunctions()

</script>

<template>


<div class="body">
    <label for="filter">
    <select id="filter" v-model="filter" >
        <option value="all" >all</option>
        <option value="phone" >phone</option>
        <option value="laptop" >laptop</option>
        <option value="audio" >audio</option>
    </select>
    </label>
    <SearchBox @updateSearchText="updateSearchText" @clearSearch="clearSearch" :tablica="names" />
</div>



</template>

<style scoped>


  
</style>
