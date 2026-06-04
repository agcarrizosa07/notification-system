import { PrismaClient, Category, User } from '@prisma/client'

// Handle all database operations related to users 
export class UserRepository {
    private prisma: PrismaClient

    constructor(prisma: PrismaClient) {
        this.prisma = prisma
    }

    // Retrieve users subscribed to a specific category
    async findByCategory(category: Category): Promise<User[]> {
        const usersByCategory = await this.prisma.user.findMany({
                                where: {
                                    subscribed: {
                                        has: category 
                                    }
                                }
                            })
        return usersByCategory;
    }

    // Retrieve all users from the database
    async findAll(): Promise<User[]> {
        const users = await this.prisma.user.findMany()
        return users
    }
}