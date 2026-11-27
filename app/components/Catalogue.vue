<template>
  <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
    <div class="w-full h-card p-card bg-white border border-contour rounded-lg flex flex-col justify-between">
      <div class="space-y-1.5">
        <h2 class="text-xs font-semibold text-gray-900">
          Create catalog
        </h2>
        <p class="text-xs text-detail leading-relaxed">
          Create new catalog to add products and generate content.
        </p>
      </div>

      <Button class="w-full h-btn">Create catalog</Button>
    </div>

    <Card
      title="Christmas 2024"
      :tags="['Sneakers', 'boots']"
      date="12.27.2024"
      :count="254"
    />

    <Card
      title="A very big title for a catalog with many thing"
      :tags="['Sneakers', 'boots', 'Belt', 'Socks', '+3']"
      date="12.27.2024"
      :count="254"
    />
  </section>
</template>