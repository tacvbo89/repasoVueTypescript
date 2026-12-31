<template>
    <div>
<section>
    <h2>#1 Bulbasaulr</h2>
    <img />
    <button>Siguiente</button>
    <h3>Pokemon</h3>
</section>
    </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
interface Pokemon{
    id:number;
    name:string;
    image:string;


};

const pokemonId = ref(1);

const response  = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId.value}`);
const responseData = await response.json();
console.log(responseData);


</script>

<style scoped>

</style>