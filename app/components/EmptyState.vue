<template>
  <section class="flex flex-col gap-4 items-center justify-center h-[60vh]">
    <p class="text-muted-foreground text-sm">{{ message }}</p>

    <Button
      v-if="id === 'insights'"
      label="Add your first insight"
      @click="navigateTo('/new')"
    />
  </section>
</template>

<script setup lang="ts">
import Button from "./ui/Button.vue";

defineProps<{ id?: string; message: string }>();
</script>
