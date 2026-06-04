import { User, Message } from '@prisma/client'
import { INotificationChannel } from '../interfaces/INotificationChannel'

export class PushChannel implements INotificationChannel { 
    async send(user: User, message: Message): Promise<void> { 
        console.log(`[Push] Sending to device of user ${user.id}: "${message.body}"`) 
    } 
}