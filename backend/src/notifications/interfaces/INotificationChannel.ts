import { User, Message } from '@prisma/client'

export interface INotificationChannel {
    send(user: User, message: Message): Promise<void>
}