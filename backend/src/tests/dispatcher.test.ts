import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NotificationDispatcher } from '../notifications/NotificationDispatcher'
import { Channel, Category, Status } from '@prisma/client'

// Mock LogRepository
const mockLogRepository = {
    create: vi.fn().mockResolvedValue({}),
    findAll: vi.fn().mockResolvedValue([])
}

// Mock users
const mockUsers = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john@test.com',
        phoneNumber: '+521234567890',
        subscribed: [Category.Sports, Category.Finance],
        channels: [Channel.SMS, Channel.Email]
    },
    {
        id: 2,
        name: 'Jane Doe',
        email: 'jane@test.com',
        phoneNumber: '+521234567891',
        subscribed: [Category.Movies],
        channels: [Channel.Push]
    }
]

// Mock message
const mockMessage = {
    id: 1,
    category: Category.Sports,
    body: 'Test message',
    timeStamp: new Date()
}

describe('NotificationDispatcher', () => {
    let dispatcher: NotificationDispatcher

    beforeEach(() => {
        vi.clearAllMocks()
        dispatcher = new NotificationDispatcher(mockLogRepository as any)
    })

    it('should send notifications to subscribed users only', async () => {
        await dispatcher.dispatch(mockUsers as any, mockMessage as any)
        // John is subscribed to Sports — 2 channels = 2 sends
        // Jane is subscribed to Movies only — should get nothing
        expect(mockLogRepository.create).toHaveBeenCalledTimes(2)
        expect(mockLogRepository.create).toHaveBeenCalledWith(
            Category.Sports,
            Channel.SMS,
            Status.Sent,
            1, // John's user ID
            mockMessage.id
        )
    })
    it('should not notify unsubscribed users', async () => {
    // send a Movies message
    // John is not subscribed to Movies
    // only Jane should be notified
    // expect mockLogRepository.create to be called how many times?
        await dispatcher.dispatch(mockUsers as any, { ...mockMessage, category: Category.Movies } as any)
        expect(mockLogRepository.create).toHaveBeenCalledTimes(1)
        expect(mockLogRepository.create).toHaveBeenCalledWith(
            Category.Movies,
            Channel.Push,
            Status.Sent,
            2, // Jane's user ID
            mockMessage.id
        )
    })

    it('should fire each channel independently', async () => {
        // John has SMS + Email
        // send a Sports message
        // expect create to be called twice — once per channel
        // verify it was called with Channel.SMS and Channel.Email specifically
        await dispatcher.dispatch(mockUsers as any, mockMessage as any)
        expect(mockLogRepository.create).toHaveBeenCalledTimes(2)
        expect(mockLogRepository.create).toHaveBeenCalledWith(
            Category.Sports,
            Channel.SMS,
            Status.Sent,
            1, // John's user ID
            mockMessage.id
        )
        expect(mockLogRepository.create).toHaveBeenCalledWith(  
            Category.Sports,
            Channel.Email,
            Status.Sent,
            1, // John's user ID
            mockMessage.id
        )
    })

    it('should log Failed status when channel throws', async () => {
        vi.spyOn(dispatcher['channels'][Channel.SMS], 'send')
            .mockRejectedValue(new Error('SMS failed'))
        
        await dispatcher.dispatch(mockUsers as any, mockMessage as any)
        
        // SMS failed — logged as Failed
        expect(mockLogRepository.create).toHaveBeenCalledWith(
            Category.Sports, Channel.SMS, Status.Failed, 1, mockMessage.id
        )
        
        // Email still succeeded — this is the fault tolerance proof
        expect(mockLogRepository.create).toHaveBeenCalledWith(
            Category.Sports, Channel.Email, Status.Sent, 1, mockMessage.id
        )
        
        // Total: 2 calls — one Failed, one Sent
        expect(mockLogRepository.create).toHaveBeenCalledTimes(2)
    })

    it('should handle empty user list without crashing', async () => {
        // dispatch with an empty array
        // expect no errors and no notifications sent
        await expect(dispatcher.dispatch([], mockMessage as any)).resolves.not.toThrow()
        expect(mockLogRepository.create).not.toHaveBeenCalled()
    })
})