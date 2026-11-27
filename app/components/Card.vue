<template>
  <article class=" h-card p-card bg-white border border-cardBorder rounded-lg flex flex-col justify-between">
   
    <div class="flex items-start justify-between gap-2">
      <h2 class="text-base font-bold text-gray-900 leading-snug">
        {{ title }}
      </h2>
      <button type="button" class="text-gray-500 hover:text-gray-900 font-bold leading-none px-1">
        ...
      </button>
    </div>

    
    <div class="flex flex-wrap gap-1.5 rounded">
      <span
        v-for="(tag, index) in tags"
        :key="index"
        class="border border-cardBorder rounded px-2 py-0.5 text-xs text-gray-600  bg-fondet"
      >
        {{ tag }}
      </span>
    </div>

    
    <div class="space-y-0.5">
      <p class="text-xs text-detail">
        Created on {{ date }}
      </p>
      <p class="text-xs font-medium text-nbprod">
        {{ count }} products
      </p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  tags: {
    type: Array,
    default: () => [],
  },
  date: {
    type: String,
    required: true,
  },
  count: {
    type: Number,
    required: true,
  },
})
</script>