<template>
    <div>
        <!-- <div><h1>{{ product.name }} {{ product.quantity }}</h1></div> -->
         <span>{{ name }}</span>
         <button @click="$.emit('increment')">+</button>
         <span>{{ quantity }}</span>
         <button @click="$.emit('decrement')">-</button>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    name:String,
    quantity:number;
}>();
defineEmits<{
    (event:'increment'):void;
    (event:'decrement'):void;
}>();
</script>

<style scoped>
div{
    display:flex;
    gap:10px;
    align-items:center;
    margin-bottom:10px;
}
button{
    padding:10px 20px;
}
span{
    width:70px;


}
</style>