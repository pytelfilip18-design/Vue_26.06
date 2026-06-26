import { ref, computed, watch } from 'vue'
const products = [
  { id: 1, name: "Apple iPhone 15", category: "phone" },
  { id: 2, name: "Samsung Galaxy S24", category: "phone" },
  { id: 3, name: "MacBook Air M3", category: "laptop" },
  { id: 4, name: "Dell XPS 13", category: "laptop" },
  { id: 5, name: "Sony WH-1000XM5", category: "audio" },
];

const filter = ref('all')
const text = ref('')
function updateSearchText(search) {
    text.value = search
}

    
export function useFunctions() {
    const searchProducts = computed(() => {
        if(filter.value === 'all') {
            return products.filter(product => product.name.toLowerCase().includes(text.value) && product.id <= 5)
            
        }
        return products.filter(product => {
            return product.name.toLowerCase().includes(text.value) && product.category === filter.value && product.id <= 5
        })
    })
    const names = computed(() => {
        return searchProducts.value.map(product => product.name)
    })
    function clearSearch() {
        text.value = ''
    }

    return {
        filter,
        names,
        searchProducts,
        clearSearch,
        updateSearchText
    }
    
    


}