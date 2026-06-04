<template>
    <div>   
        <form @submit.prevent="handleSubmit">
            <label for="category">Category:</label>
            <select id="category" v-model="category">
            <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat }}
            </option>
            </select>

            <label for="body">Message:</label>
            <textarea id="body" v-model="body" placeholder="Enter message..." />

            <p v-if="success" class="success">{{ success }}</p>
            <p v-if="error" class="error">{{ error }}</p>

            <button type="submit">Send Notification</button>
        </form>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Category } from '../types/index'
import { sendNotification } from '../services/api'

const category = ref<Category>(Category.Sports)
const categories = Object.values(Category)
const emit = defineEmits(['submitted'])
const body = ref('')
const success = ref('')
const error = ref('')

async function handleSubmit() {
    // Validate that the message body is not empty
    if (!body.value.trim()) {
        error.value = 'Message cannot be empty'
        return
    }
  
    // Attempt to send the notification and handle success or error responses
    try {
        await sendNotification({ category: category.value, body: body.value })
        success.value = 'Notification sent successfully!'
        emit('submitted')
        error.value = ''
        body.value = ''
    } 
    catch (err) {
        console.error('Error sending notification:', err)
        error.value = 'Failed to send notification. Please try again.'
        success.value = ''
    }
}
</script>