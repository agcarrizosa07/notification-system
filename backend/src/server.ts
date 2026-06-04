import express from 'express'
import dotenv from 'dotenv'
import notificationRoutes from './routes/notification.routes'
import cors from 'cors'

dotenv.config()

const app = express()
app.use(cors())
const PORT = process.env.PORT || 3000

// Middleware to parse JSON bodies and use notification routes
app.use(express.json())
// Use the notification routes for all /api endpoints
app.use('/api', notificationRoutes)

// Start the server and listen on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})  

export default app