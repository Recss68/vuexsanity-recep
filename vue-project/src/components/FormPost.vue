<template>
  <form @submit.prevent="handleSubmit" class="subscribe-form">
    <h2>Subscribe to our newsletter</h2>
    <input
      v-model="email"
      type="email"
      placeholder="Email address"
      required
      :disabled="loading || success"
    />
    <button type="submit" :disabled="loading || success">
      {{ loading ? 'Sending...' : success ? 'Subscribed!' : 'Subscribe' }}
    </button>
    <p v-if="success" class="success">✅ Thank you for subscribing!</p>
    <p v-if="errorMsg" class="error">❌ {{ errorMsg }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { sanity } from '../sanity'
import type { SubscribeDoc } from '../types/sanity'

const email = ref<string>('')
const loading = ref<boolean>(false)
const success = ref<boolean>(false)
const errorMsg = ref<string>('')

const handleSubmit = async (): Promise<void> => {
  if (!email.value) return
  loading.value = true
  success.value = false
  errorMsg.value = ''

  try {
    const doc: SubscribeDoc = { _type: 'subscribe', email: email.value }
    await sanity.create(doc)
    success.value = true
    email.value = ''
    setTimeout(() => (success.value = false), 3000)
  } catch (err: any) {
    console.error('Sanity error:', err?.response?.body || err.message || err)
    errorMsg.value = 'Er ging iets mis bij het verzenden.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.subscribe-form {
  margin: 0.25rem;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 320px;
  width: 100%;
  padding: 16px;
  background-color: #fafafa;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  h2 {
    color: black;
  }
}

.subscribe-form input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.2s ease;
}

.subscribe-form input:focus {
  outline: none;
  border-color: #888;
}

.subscribe-form button {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background-color: #d9d9d9; /* lichte grijs */
  color: #333;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.subscribe-form button:hover {
  background-color: #c4c4c4; /* iets donkerder bij hover */
}

.subscribe-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.success {
  color: #27ae60;
  font-size: 14px;
  margin-top: 4px;
}

.error {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 4px;
}
</style>
