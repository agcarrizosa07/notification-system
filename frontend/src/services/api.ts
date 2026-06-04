import { Category } from '../types/index'

const BASE_URL = 'http://localhost:3000/api'

export async function sendNotification(notification: { category: Category; body: string }) {
    // Send a POST request to the backend to create a new notification
    const response = await fetch(`${BASE_URL}/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notification),
    })

    if (!response.ok) {
        throw new Error(`Request failed: ${response.statusText}`)
    }

    return await response.json()
    
}

// Fetch all notification logs from the backend
export async function getLogs() {
    const response = await fetch(`${BASE_URL}/logs`)

    if (!response.ok) {
        throw new Error(`Request failed: ${response.statusText}`)
    }
    
    return await response.json()
}