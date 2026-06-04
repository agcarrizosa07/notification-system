import { Request, Response } from 'express'
import { Category, PrismaClient } from '@prisma/client'
import { NotificationService } from '../services/notification.service'

const prisma = new PrismaClient()
const notificationService = new NotificationService(prisma)

export const sendNotification = async (req: Request, res: Response) => {
    // extract category and body from the request body
    const { category, body } = req.body

    // validate that category and body are provided and that category is valid
    if (!category || !body) {
        return res.status(400).json({ error: 'Category and body are required' })
    }

    // validate that the provided category is one of the defined enum values
    if(!Object.values(Category).includes(category)) {
        return res.status(400).json({ error: 'Invalid category' })
    }

    try {
        const result = await notificationService.sendNotification(category, body)
        res.status(201).json(result)
    } 
    catch (error) {
        console.error('[Controller] sendNotification error:', error)
        res.status(500).json({ error: 'Failed to send notification' })
    }
}

export const getLogs = async (req: Request, res: Response) => {
    // retrieve all notification logs with related user and message data
    try {
        const logs = await notificationService.getLogs()
        res.status(200).json(logs)
    } 
    catch (error) {
        console.error('[Controller] getLogs error:', error)
        res.status(500).json({ error: 'Failed to retrieve logs' })
    }
}