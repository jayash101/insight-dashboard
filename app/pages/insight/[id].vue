<template>
  <article>
    <NuxtLink
      to="/"
      class="flex items-center gap-1 font-semibold text-primary dark:hover:text-orange-300 hover:underline hover:underline-offset-2"
    >
      <Icon name="uil:arrow-left" class="text-xl" />
      Back to Home
    </NuxtLink>

    <section
      class="relative bg-card p-6 rounded-md mt-8 max-h-[60vh] h-[60vh] text-card-foreground flex flex-col gap-4"
    >
      <section class="flex items-center justify-between">
        <h2
          class="font-semibold text-2xl flex items-center gap-2 text-blue-300"
        >
          <Icon name="uil:comment-notes" /> {{ insight.title }}
        </h2>

        <button
          class="flex items-center justify-center cursor-pointer hover:bg-accent-foreground/50 rounded-full p-1 group [transition:all_0.2s_ease] hover:[transition:all_0.2s_ease]"
          :class="{
            'bg-accent-foreground/50': isClicked,
          }"
          @click="isClicked = !isClicked"
        >
          <Icon
            name="mdi:dots-vertical"
            class="text-2xl text-primary group-hover:text-foreground group-hover:[transition:all_0.2s_ease]"
            :class="{
              'text-foreground!': isClicked,
            }"
          />
        </button>

        <Dropdown :hidden="!isClicked" :id="insight.id" />
      </section>

      <section class="flex items-center gap-4">
        <span
          class="text-sm py-1 px-3 rounded-2xl text-card-foreground"
          :class="{
            'bg-blue-400': insight.type === 'note',
            'bg-green-600': insight.type === 'link',
            'bg-purple-600': insight.type === 'idea',
          }"
        >
          {{ insight.type }}
        </span>

        <div class="text-sm flex items-center gap-1">
          Posted At: {{ " " }}

          <span class="font-medium text-muted-foreground">
            {{
              new Date(Number(insight.createdAt)).toISOString().split("T")[0]
            }}
          </span>
        </div>
      </section>

      <p class="text-justify mt-4">
        {{ insight.description }}
      </p>
    </section>
  </article>
</template>

<script setup lang="ts">
import { Dropdown } from "~/components/ui";

const isClicked = ref(false);

const route = useRoute();

const { insights } = useInsights();

const insight = insights.value.find((i) => i.id === route.params.id);

if (!insight) {
  throw createError({
    statusCode: 404,
    statusText: "Insight not found",
  });
}

useHead(() => ({
  title: insight.title ? `Insight . ${insight.title}` : "Insight",
  meta: [
    {
      name: "description",
      content: insight.description,
    },
  ],
}));
</script>
