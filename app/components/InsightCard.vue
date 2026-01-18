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

    <section class="flex flex-col items-start justify-between h-full gap-4">
      <p class="text-secondary-foreground text-sm text-justify">
        {{ description }}
      </p>

      <section class="flex items-center gap-2 font-semibold text-sm">
        <button
          class="text-destructive w-fit p-2 pl-0 rounded-md hover:bg-destructive/40 hover:pl-2 [transition:all_0.4s_ease] hover:[transition:all_0.4s_ease] cursor-pointer"
          @click="deleteInsight(id)"
        >
          Delete
        </button>

        <NuxtLink
          :to="`/insight/${id}`"
          class="text-blue-500 w-fit hover:text-sky-300 [transition:all_0.25s_ease] hover:[transition:all_0.25s_ease] cursor-pointer"
        >
          View
        </NuxtLink>
      </section>
    </section>
  </section>
</template>

<script setup lang="ts">
import type { Insight } from "~/types/insights.type";

const props = defineProps<{
  insight: Insight;
}>();

const { deleteInsight } = useInsights();

const { id, type, title, description, createdAt } = props.insight;
</script>
