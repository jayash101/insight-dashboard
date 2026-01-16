<template>
  <section class="flex flex-col gap-2">
    <label :for="for" class="font-medium text-[15px]">
      {{ label }}
    </label>

    <input
      v-if="id === 'input'"
      :id="for"
      :type="type || 'text'"
      :placeholder="placeholder"
      :value="modelValue"
      v-bind="inputAttrs"
      ref="searchInput"
      @input="
        emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
      class="w-full outline outline-border rounded-md py-2 px-3 text-sm not-dark:outline-2 focus:outline-primary"
    />

    <textarea
      v-else-if="id === 'textarea'"
      :id="for"
      :placeholder="placeholder"
      :value="modelValue"
      @input="
        emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)
      "
      class="w-full border-none outline outline-border rounded-md focus:outline-primary py-2 px-3 text-sm resize-none"
      :rows="rows || '3'"
    ></textarea>

    <select
      v-else-if="id === 'select'"
      :value="modelValue"
      @input="
        emit('update:modelValue', ($event.target as HTMLSelectElement).value)
      "
      class="w-full border border-border dark:bg-primary-foreground rounded text-sm dark:font-medium px-3 py-2 cursor-pointer"
    >
      <option v-for="option in options" :key="option.id" :value="option.id">
        {{ option.label }}
      </option>
    </select>

    <span v-else class="text-muted select-none italic">null</span>
  </section>
</template>

<script setup lang="ts">
import type { InputTypeHTMLAttribute } from "vue";

// for passing props
defineProps<{
  id: "input" | "textarea" | "select";
  type?: InputTypeHTMLAttribute;
  rows?: string;
  options?: { id: string; label: string }[];
  placeholder?: string;
  modelValue: string;
  for?: string;
  label?: string;
}>();

// for passing attributes
const inputAttrs = useAttrs();

// for passing refs
const searchInput = ref<HTMLInputElement | null>(null);

defineExpose({
  focus: () => searchInput.value?.focus(),
  blur: () => searchInput.value?.blur(),
  el: searchInput,
});

// for passing event
const emit = defineEmits(["update:modelValue"]);
</script>
