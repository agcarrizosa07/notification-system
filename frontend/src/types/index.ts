export enum Category {
    Sports = 'Sports',
    Finance = 'Finance',
    Movies = 'Movies'
}

export interface LogEntry {
    id: number
    createdAt: string
    category: string
    channel: string
    status: string
    user: {
        name: string
        email: string
    }
    message: {
        body: string
        category: string
    }
}