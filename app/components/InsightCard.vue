<template>
  <section
    class="bg-card border border-border dark:border-card-foreground/50 rounded-xl p-6 shadow flex flex-col gap-3 transition hover:bg-linear-to-br dark:hover:from-card dark:hover:to-black hover:from-gray-200 hover:to-white hover:shadow-xl"
  >
    <h3 class="font-semibold text-lg">
      {{ title }}
    </h3>

    <section class="flex gap-4 items-center">
      <span
        :class="{
          'bg-blue-400': type === 'note',
          'bg-green-500': type === 'link',
          'bg-purple-600': type === 'idea',
        }"
        class="py-1 px-3 rounded-2xl text-xs text-card-foreground"
      >
        {{ type }}
      </span>

      <div class="text-xs flex items-center gap-1">
        Posted At: {{ " " }}

        <span class="font-medium text-muted-foreground">
          {{ new Date(Number(createdAt)).toISOString().split("T")[0] }}
        </span>
      </div>
    </section>

    <p class="text-secondary-foreground text-sm text-justify">
      {{ description }}
    </p>
  </section>
</template>

<script setup lang="ts">
import type { Insight } from "~/types/insights.type";

const props = defineProps<{
  insight: Insight;
}>();

const { type, title, description, createdAt } = props.insight;
</script>
