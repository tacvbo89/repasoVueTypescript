<template>
  <h2>MI carrito de compras</h2>
  <div v-for="product in products" :key="product.id">
    
    <ShoppingCartComponent v-if="product.quantity>0" :name="product.name" :quantity="product.quantity" @increment="handleIncrement(product.id)" @decrement="handleDecrement(product.id)"/>
    </div>
    <Suspense>
      <PokemonINfoComponent />
    </Suspense>
</template>
<script setup lang="ts">
import ShoppingCartComponent from './components/shoppingCartComponent.vue';
import PokemonINfoComponent from './components/pokemonINfoComponent.vue';
import { useProduct } from './composables/useProduct';
const { products,handleIncrement,handleDecrement } = useProduct();
</script>