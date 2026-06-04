import { PrismaClient, NotificationLog, Channel, Category, Status, Prisma } from '@prisma/client'

// Define a type that includes related user and message data for notification logs
export type NotificationLogWithRelations = Prisma.NotificationLogGetPayload<{
        include: {
            user: true,
            message: true,
        }
    }>

// Handle all database operations related to notification logs
export class LogRepository {
    private prisma: PrismaClient

    constructor(prisma: PrismaClient) {
        this.prisma = prisma
    }

    // Create a new log entry for a notification attempt
    async create(category: Category, channel: Channel, status: Status, userId: number, messageId: number): Promise<NotificationLog> {
        const log = await this.prisma.notificationLog.create({
            data: {
                category,
                channel,
                status,
                userId,
                messageId
            },
        })
        return log
    }

    // Retrieve all log entries with related user and message data, ordered by creation date
    async findAll(): Promise<NotificationLogWithRelations[]> {
        const logs = await this.prisma.notificationLog.findMany({
            include: {
                user: true,
                message: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })
        return logs
    }
}
