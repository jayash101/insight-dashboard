<template>
  <section class="min-h-screen bg-background text-foreground">
    <header class="border-b dark:border-gray-500 flex items-center px-6">
      <h1 class="text-2xl font-semibold py-4">Insight Dashboard</h1>
    </header>

    <main class="p-6 max-w-7xl mx-auto">
      <slot />
    </main>
  </section>
</template>

<script setup lang="ts"></script>
