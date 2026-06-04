import { PrismaClient, Category } from '@prisma/client'
import { MessageRepository } from '../repositories/message.repository'
import { UserRepository } from '../repositories/user.repository'
import { LogRepository, NotificationLogWithRelations } from '../repositories/log.repository'
import { NotificationDispatcher } from '../notifications/NotificationDispatcher'


export class NotificationService {
    private messageRepository: MessageRepository
    private userRepository: UserRepository
    private dispatcher: NotificationDispatcher
    private logRepository: LogRepository

    constructor(prisma: PrismaClient) {
        // initialize all three repositories and the dispatcher
        this.messageRepository = new MessageRepository(prisma)
        this.userRepository = new UserRepository(prisma)
        this.logRepository = new LogRepository(prisma)
        this.dispatcher = new NotificationDispatcher(this.logRepository)
    }

    async sendNotification(category: Category, body: string) {
        //Create a new message in the database with the given category and body
        const message = await this.messageRepository.create(category, body)
        
        //Retrieve all users subscribed to the message's category
        const users = await this.userRepository.findByCategory(category)

        //Dispatch the notification to all subscribed users
        await this.dispatcher.dispatch(users, message)

        // Return the message and the number of users notified
        return {
            message,
            notifiedUsers: users.length
        }
    }

    async getLogs(): Promise<NotificationLogWithRelations[]> {
        return await this.logRepository.findAll()
    }
}