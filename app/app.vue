<script setup lang="ts">
import Catalogue from './components/Catalogue.vue';

</script>

<template>
<main class="flex flex-col lg:flex-row min-h-screen">
        <Sidebar />
    
      
     
    

    <div class="flex-1 flex flex-col">
      <Header />
      <section class="flex-1 p-4">
       
       <Catalogue />
      </section>
    </div>
    
    
  </main>
   
</template>