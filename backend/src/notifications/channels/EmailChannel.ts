import { User, Message } from '@prisma/client'
import { INotificationChannel } from '../interfaces/INotificationChannel'

export class EmailChannel implements INotificationChannel { 
    async send(user: User, message: Message): Promise<void> { 
        console.log(`[Email] Sending to ${user.email}: "${message.body}"`) 
    } 
}