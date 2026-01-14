<template>
  <button
    class="bg-primary text-primary-foreground text-sm font-medium p-2 rounded-md hover:bg-orange-500 transition cursor-pointer"
    @click="emit('click')"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
}>();

const emit = defineEmits(["click"]);
</script>
