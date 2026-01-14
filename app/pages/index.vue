<template>
  <section>
    <h2 class="text-xl font-bold mb-4">Dashboard</h2>

    <!-- <p class="text-foreground">Your learning, organized</p> -->

    <section
      v-if="hasInsights"
      class="flex flex-col gap-4 items-center justify-center h-[70vh]"
    >
      <p class="text-muted-foreground text-sm">No insights yet</p>

      <Button label="Add your first insight" @click="router.push('/new')" />
    </section>

    <section
      v-else
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
    >
      <InsightCard
        v-for="insight in insights"
        :key="insight.id"
        :insight="insight"
      />
    </section>
  </section>
</template>

<script setup lang="ts">
import InsightCard from "~/components/InsightCard.vue";
import Button from "~/components/ui/Button.vue";

const { insights } = useInsights();

const router = useRouter();

// for skeleton loading
const hasInsights = computed(() => insights.value.length > 0);
</script>
