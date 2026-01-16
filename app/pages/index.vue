<template>
  <section>
    <section class="mb-6 flex justify-between items-center">
      <h2 class="text-xl font-bold text-primary">Dashboard</h2>

      <Button
        v-if="hasInsights"
        label="Add your insight"
        @click="navigateTo('/new')"
      />
    </section>

    <section class="flex gap-4 items-center">
      <button
        v-for="type in types"
        :key="type.id"
        @click="selectedType = type.id as 'all' | 'note' | 'link' | 'idea'"
        class="bg-input p-2 px-3 rounded-md text-sm font-medium capitalize cursor-pointer dark:hover:bg-gray-800 hover:bg-gray-400"
        :class="{
          'dark:bg-black/50! bg-black! text-primary! border border-primary':
            selectedType === type.id,
        }"
      >
        {{ type.label }}
      </button>
    </section>

    <EmptyState v-if="!hasInsights" id="insights" message="No insights yet" />

    <EmptyState
      v-else-if="!hasFilteredResults"
      message="No insights match your search or filter"
    />

    <section
      v-if="hasFilteredResults"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8"
    >
      <InsightCard
        v-for="insight in filteredInsights"
        :key="insight.id"
        :insight="insight"
      />
    </section>
  </section>
</template>

<script setup lang="ts">
import { Button, Input } from "~/components/ui";
import type { InsightType } from "~/types/insights.type";
import { TYPES as types } from "~/utils/constant";

const { insights } = useInsights();

const selectedType = ref<"all" | InsightType>("all");

const search = useState<string>("search");

const filteredInsights = computed(() => {
  return insights.value.filter((insight) => {
    const matchesType =
      selectedType.value === "all" || insight.type === selectedType.value;

    const matchesText =
      insight.title.toLowerCase().includes(search.value.trim().toLowerCase()) ||
      insight.description
        .toLowerCase()
        .includes(search.value.trim().toLowerCase());

    return matchesType && matchesText;
  });
});

// for skeleton loading
const hasInsights = computed(() => insights.value.length > 0);
const hasFilteredResults = computed(() => filteredInsights.value.length > 0);
</script>
