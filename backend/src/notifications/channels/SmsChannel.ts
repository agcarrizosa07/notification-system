import { User, Message } from '@prisma/client'
import { INotificationChannel } from '../interfaces/INotificationChannel'

export class SmsChannel implements INotificationChannel { 
    async send(user: User, message: Message): Promise<void> { 
        console.log(`[SMS] Sending to ${user.phoneNumber}: "${message.body}"`) 
    } 
}