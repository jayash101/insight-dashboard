<template>
  <section>
    <h2 class="text-xl font-bold mb-4">New Insight</h2>

    <form class="flex flex-col gap-8 py-4">
      <section class="flex flex-col gap-6">
        <!-- <label for="input" class="font-medium text-[15px]">Title</label>

        <input
          id="input"
          type="text"
          placeholder="Enter at least three characters"
          class="w-full outline outline-border rounded-md py-2 px-3 text-sm focus:outline-primary"
        />

        <textarea
          class="w-full outline outline-border rounded-md focus:outline-primary py-2 px-3 text-sm resize-none"
          placeholder="Some content here"
          rows="4"
        ></textarea>

        <select
          class="w-full border border-border dark:bg-primary-foreground rounded text-sm dark:font-medium px-3 py-2 cursor-pointer"
        >
          <option value="note">Note</option>
          <option value="link">Link</option>
          <option value="idea">Idea</option>
        </select> -->

        <Input
          id="input"
          label="Title"
          type="input"
          for="title"
          placeholder="Enter at least three characters"
        />

        <Input
          id="textarea"
          label="Description"
          placeholder="Enter at least one sentence"
          for="description"
          rows="4"
        />

        <Input
          id="select"
          label="Type"
          for="type"
          :options="[
            { id: 'note', label: 'Note' },
            { id: 'link', label: 'Link' },
            { id: 'idea', label: 'Idea' },
          ]"
        />
      </section>

      <Button label="Save Insight" />
    </form>
  </section>
</template>

<script setup lang="ts">
import Button from "~/components/ui/Button.vue";
import Input from "~/components/ui/Input.vue";
</script>
