export enum Category { 
    Sports = 'Sports', 
    Finance = 'Finance', 
    Movies = 'Movies' 
} 
    
export enum Channel { 
    SMS = 'SMS', 
    Email = 'Email', 
    Push = 'Push' 
} 

export enum Status { 
    Sent = 'sent', 
    Failed = 'failed', 
    Pending = 'pending' 
} 

export interface Message { 
    id: number; 
    category: Category; 
    body: string; 
} 

export interface User { 
    id: number; 
    name: string; 
    email: string; 
    phoneNumber: string; 
    subscribed: Category[]; 
    channels: Channel[]; 
} 

export interface NotificationLog { 
    id: number; 
    userId: User['id']; 
    messageId: Message['id']; 
    channel: Channel; 
    category: Category; 
    status: Status;
    sentAt?: Date;
    createdAt: Date; 
} 