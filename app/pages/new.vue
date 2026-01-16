<template>
  <section>
    <h2 class="text-xl font-bold mb-4 text-primary">New Insight</h2>

    <form class="flex flex-col gap-8 py-4" @submit.prevent="handleSubmit">
      <section class="flex flex-col gap-6">
        <Input
          id="input"
          label="Title"
          type="input"
          for="title"
          placeholder="Enter at least three characters"
          v-model="formData.title"
        />

        <Input
          id="textarea"
          label="Description"
          placeholder="Enter at least one sentence"
          for="description"
          rows="4"
          v-model="formData.description"
        />

        <Input
          id="select"
          label="Type"
          for="type"
          :options="TYPE_OPTIONS"
          v-model="formData.type"
        />
      </section>

      <Button label="Save Insight" :disabled="!isValid" />
    </form>
  </section>
</template>

<script setup lang="ts">
import Button from "~/components/ui/Button.vue";
import Input from "~/components/ui/Input.vue";
import type { Insight } from "~/types/insights.type";

const formData = reactive<Omit<Insight, "id" | "createdAt">>({
  title: "",
  description: "",
  type: "note",
});

const { addInsight } = useInsights();

const isValid = computed(() => {
  return (
    formData.title.trim().length > 3 && formData.description.trim().length > 0
  );
});

const handleSubmit = () => {
  // console.log("Form Data:", formData);

  if (!isValid.value) return;

  addInsight({
    title: formData.title,
    description: formData.description,
    type: formData.type,
    createdAt: Date.now().toString(),
  });

  navigateTo("/");
};
</script>
