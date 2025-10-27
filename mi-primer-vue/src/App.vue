<script setup>
import { ref, computed} from "vue";

const name = "Vue 3";

const color= ["green", "red"];

// counter ahora es una variable reactiva
const counter = ref(0);
const arryFavoritos = ref ([]);

const increment = () => {
    // mutamos el valor a través de .value
    counter.value++;
};

const Descrement= () =>{
  counter.value--;
}

const Reset = () =>{
  counter.value=0;
}

const add= () =>{
  arryFavoritos.value.push(counter.value);
}


const blockedNumbers = computed(() => {
   const number = arryFavoritos.value.find((num) => num === counter.value); 
    return number || number === 0;
});

const classCounter = computed(() => {
    if (counter.value === 0) {
        return "zero";
    }
    return counter.value > 0 ? "positive" : "negative";
});
</script>

<template>
  <div class="container text-center mt-5">
    <h1>Hola {{ name }}!</h1>
    <h2 :class="classCounter">{{ counter }}</h2>
    <div class="btn-group"></div>
    <button @click="increment" class="btn btn-success">Click incremet</button>
    <button @click="Descrement" class="btn btn-danger">Click decrement</button>
    <button @click="Reset"  class="btn btn-dark">Click reset</button>
    <button @click="add" :disabled="blockedNumbers" class="btn btn-primary">Agregar</button>
    <ul class="list-group mt-2">
      <li v-for="(item, index) in arryFavoritos" :key="index" class="list-group-item">
        {{ item }}
      </li>
    </ul>
  </div>
    
</template>
<style>
h1 {
    color: #42b983;
}
.positive {
  color: green;
}
.negative {
  color: red;
}

.zero {
  color: peru;
}
</style>

