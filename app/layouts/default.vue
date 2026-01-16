<template>
  <section class="min-h-screen bg-background text-foreground">
    <header class="border-b dark:border-primary flex items-center px-6">
      <section
        class="max-w-7xl w-7xl mx-auto p-4 py-3 flex flex-col lg:flex-row items-center justify-between"
      >
        <NuxtLink to="/">
          <h1 class="text-2xl font-semibold py-4">InsightBoard</h1>
        </NuxtLink>

        <nav class="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <Input
            v-if="route.path === '/'"
            ref="searchInput"
            id="input"
            type="text"
            placeholder="Type / to search"
            v-model="search"
            class="py-1.5! w-[75vw]! lg:w-60!"
          />

          <ul class="flex items-center gap-8 text-sm">
            <NuxtLink
              v-for="link in NAVLINKS"
              :key="link.id"
              :to="link.to"
              class="mt-1 hover:underline hover:underline-offset-2"
              :class="{
                'font-semibold text-accent-foreground hover:no-underline!':
                  route.path === link.to,
              }"
            >
              {{ link.label }}
            </NuxtLink>
          </ul>
        </nav>
      </section>
    </header>

    <main class="p-6 max-w-7xl mx-auto">
      <slot />
    </main>

    <section
      v-if="recentlyDeleted"
      class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-card-foreground text-card px-4 py-2 rounded-lg flex gap-4 items-center font-medium text-sm"
    >
      <span>Insight Deleted</span>

      <button
        class="text-blue-600 w-fit font-semibold p-2 pl-0 rounded-md hover:text-blue-800 cursor-pointer"
        @click="undoDelete"
      >
        Undo
      </button>
    </section>
  </section>
</template>

<script setup lang="ts">
import { Input } from "~/components/ui";

const route = useRoute();

const search = useState<string>("search", () => "");
const searchInput = ref<HTMLInputElement | null>(null);
const isFocused = ref(false);

const { recentlyDeleted, undoDelete } = useInsights();

// keyboard ux
const handleKey = (e: KeyboardEvent) => {
  if (searchInput.value && e.key === "/") {
    e.preventDefault();

    searchInput.value?.focus();
    isFocused.value = true;
  }
};

const handleClickOutside = (e: MouseEvent) => {
  if (searchInput.value && !searchInput.value.contains(e.target as Node)) {
    e.preventDefault();
    searchInput.value.blur();
    isFocused.value = false;
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKey);
  window.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKey);
  window.removeEventListener("click", handleClickOutside);
});
</script>
