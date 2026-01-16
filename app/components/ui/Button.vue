<template>
  <button
    class="bg-primary text-primary-foreground text-sm font-semibold p-2 rounded-md hover:bg-orange-500 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
    :class="{
      class: condition,
    }"
    @click="emit('click')"
    :disabled="disabled"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  disabled?: boolean;
  class?: string;
  condition?: boolean;
}>();

const emit = defineEmits(["click"]);
</script>
