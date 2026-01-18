<template>
  <section
    class="absolute flex top-16 right-10 flex-col p-2 w-30 lg:w-40 gap-2 bg-linear-to-br from-background to-popover text-popover-foreground shadow shadow-popover rounded [transition:opacity_0.3s_ease]"
    :class="{
      hidden,
    }"
  >
    <button
      v-for="menu in MENU_DROPDOWN"
      :key="menu.id"
      @click="handleClick(menu.id)"
      class="py-1 px-2 rounded-md text-sm text-start font-semibold hover:indent-1 hover:bg-accent/50 [transition:all_0.2s_ease] hover:[transition:all_0.2s_ease] cursor-pointer"
    >
      {{ menu.label }}
    </button>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  hidden: boolean;
  id?: string;
}>();

const { deleteInsight } = useInsights();

const handleClick = (id: string) => {
  if (!props.id) return;

  if (id.trim().toLowerCase() === "delete") {
    deleteInsight(props.id);
    navigateTo("/");
  }
};
</script>
