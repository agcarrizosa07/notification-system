<template>
  <div>
    <!-- NotificationForm — listen for 'submitted' event -->
    <NotificationForm @submitted="fetchLogs" />
    <!-- LogHistory — pass logs as prop -->
    <LogHistory :logs="logs" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import NotificationForm from '../components/NotificationForm.vue'
import LogHistory from '../components/LogHistory.vue'
import { getLogs } from '../services/api'
import type { LogEntry } from '../types/index'

const logs = ref<LogEntry[]>([])

async function fetchLogs() {
  // call getLogs() and store result in logs.value
    try {
        logs.value = await getLogs()
    } 
    catch (err) {
        console.error('Error fetching logs:', err)
    }
}

// fetch logs when component mounts
onMounted(fetchLogs)
</script>