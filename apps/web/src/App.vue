<script setup lang="ts">
import { onMounted, ref } from "vue";

const name = ref("");
const loading = ref(true);
const failed = ref(false);

async function loadGreeting(): Promise<void> {
  loading.value = true;
  failed.value = false;

  try {
    const configuredUrl: string | undefined = import.meta.env.VITE_API_URL;
    const baseUrl =
      configuredUrl?.trim() ||
      (import.meta.env.DEV ? "http://localhost:4000" : "");
    if (!baseUrl) throw new Error("Missing API URL");

    const response = await fetch(`${baseUrl.replace(/\/+$/, "")}/hello`, {
      credentials: "omit",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Greeting request failed");

    const data: unknown = await response.json();
    if (
      typeof data !== "object" ||
      data === null ||
      !("name" in data) ||
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      throw new Error("Invalid greeting response");
    }
    name.value = data.name;
  } catch {
    failed.value = true;
  } finally {
    loading.value = false;
  }
}

onMounted(loadGreeting);
</script>

<template>
  <ion-app>
    <ion-content :fullscreen="true">
      <main>
        <div aria-live="polite" :aria-busy="loading">
          <p v-if="loading" role="status">Loading…</p>
          <template v-else-if="failed">
            <p role="alert">We couldn’t load the greeting. Please try again.</p>
            <button type="button" @click="loadGreeting">Try again</button>
          </template>
          <h1 v-else>hello {{ name }}</h1>
        </div>
      </main>
    </ion-content>
  </ion-app>
</template>
