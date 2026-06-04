<template>
  <div>
    <h2>Log History</h2>
    <table>
      <thead>
        <tr>
          <th>Timestamp</th>
          <th>User</th>
          <th>Category</th>
          <th>Channel</th>
          <th>Message</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="log in logs" :key="log.id">
        <td>{{ log.createdAt }}</td>
        <td>{{ log.user.name }}</td>
        <td>{{ log.category }}</td>
        <td>{{ log.channel }}</td>
        <td>{{ log.message.body }}</td>
        <td>{{ log.status }}</td>
        </tr>
        </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
  interface LogEntry {
      id: number
      createdAt: string
      category: string
      channel: string
      status: string
      user: {
          name: string
          email: string
      }
      message: {
          body: string
          category: string
      }
  }
  
  defineProps<{ logs: LogEntry[] }>()
</script>