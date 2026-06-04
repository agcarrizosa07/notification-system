import { PrismaClient, Category, Message } from '@prisma/client'

// Handle all database operations related to messages
export class MessageRepository {
    private prisma: PrismaClient

    constructor(prisma: PrismaClient) {
        this.prisma = prisma
    }

    // Create a new message with the specified category and body
    async create(category: Category, body: string): Promise<Message> {
        const message = await this.prisma.message.create({
            data: { category, body },
        })
        return message
    }

    // Retrieve all messages from the database
    async findAll(): Promise<Message[]> {
        const messages = await this.prisma.message.findMany()
        return messages
    }
}