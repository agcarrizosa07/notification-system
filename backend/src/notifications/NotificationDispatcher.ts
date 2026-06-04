import { User, Message, Channel, Status } from '@prisma/client'
import { INotificationChannel } from './interfaces/INotificationChannel'
import { SmsChannel } from './channels/SmsChannel'
import { EmailChannel } from './channels/EmailChannel'
import { PushChannel } from './channels/PushChannel'
import { LogRepository } from '../repositories/log.repository'

export class NotificationDispatcher {
    private channels: Record<Channel, INotificationChannel>
    private logRepository: LogRepository

    // Initialize the dispatcher with available channels and log repository
    constructor(logRepository: LogRepository) {
        this.logRepository = logRepository 
        this.channels = {
            [Channel.Email]: new EmailChannel(),
            [Channel.SMS]: new SmsChannel(),
            [Channel.Push]: new PushChannel()
        }
        
    }

    // Dispatch notifications to users based on their subscriptions and channels
    async dispatch(users: User[], message: Message): Promise<void> { 
        // Loop through each user and send the message through their subscribed channels
        for (const user of users) { 
            if (user.subscribed.includes(message.category)) { 
                for (const channel of user.channels) { 
                    try {
                        // Send the message through the specified channel and log the result 
                        await this.channels[channel].send(user, message) 
                        await this.logRepository.create(
                            message.category,
                            channel,
                            Status.Sent,
                            user.id,
                            message.id
                        )
                    } 
                    catch(logError) { 
                        console.error(`[Dispatcher] Failed to send ${channel} to user ${user.id}:`, logError)
                        await this.logRepository.create(
                            message.category,
                            channel,
                            Status.Failed,
                            user.id,
                            message.id
                        )
                    } 
                } 
            } 
        }
    }
}
