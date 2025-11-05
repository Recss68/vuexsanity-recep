<template>
  <div class="subscriber-list">
    <h2>Subscribers</h2>

    <p v-if="loading">Loading subscribers...</p>
    <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

    <ul v-if="!loading && !errorMsg">
      <li v-for="(sub, index) in subscribers" :key="sub._id || index">
        {{ sub.email }}
      </li>
    </ul>

    <p v-if="!loading && subscribers.length === 0">No subscribers found.</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { sanity } from '../sanity'

// Type voor jouw documenten
interface Subscriber {
  _id?: string
  _type: 'subscribe'
  email: string
}

const subscribers = ref<Subscriber[]>([])
const loading = ref<boolean>(true)
const errorMsg = ref<string>('')

const fetchSubscribers = async (): Promise<void> => {
  try {
    const query = `*[_type == "subscribe"] | order(_createdAt desc)`
    const data = await sanity.fetch<Subscriber[]>(query)
    subscribers.value = data
  } catch (err: any) {
    console.error('Fetch error:', err)
    errorMsg.value = 'Er ging iets mis bij het ophalen van de data.'
  } finally {
    loading.value = false
  }
}

// Data ophalen zodra component wordt geladen
onMounted(fetchSubscribers)
</script>

<style scoped>
.subscriber-list {
  padding: 20px;
  background-color: #fafafa;
  border-radius: 10px;
  border: 1px solid #e6e6e6;
  max-width: 400px;
  width: 100%;
}

.subscriber-list h2 {
  margin-bottom: 10px;
  color: #333;
}

.subscriber-list ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.subscriber-list li {
  padding: 8px 10px;
  border-bottom: 1px solid #e0e0e0;
  font-size: 15px;
  color: black;
}

.subscriber-list li:last-child {
  border-bottom: none;
}

.error {
  color: #e74c3c;
}
</style>
