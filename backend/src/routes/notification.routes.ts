import { Router } from 'express'
import { sendNotification, getLogs } from '../controllers/notification.controller'

const router = Router()

// POST /api/notifications → sendNotification
router.post('/notifications', sendNotification)
// GET /api/logs → getLogs
router.get('/logs', getLogs)

export default router