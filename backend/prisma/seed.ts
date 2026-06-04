import { PrismaClient, Category, Channel } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.user.createMany({
    skipDuplicates: true,
    data: [
      {
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        phoneNumber: '+526621234567',
        subscribed: [Category.Sports, Category.Finance],
        channels: [Channel.SMS, Channel.Email]
      },
      {
        name: 'Jane Doe',
        email: 'janedoe@gmail.com',
        phoneNumber: '+526621234568',
        subscribed: [Category.Movies, Category.Finance],
        channels: [Channel.Push, Channel.Email]
      },
      {
        name: 'Jason Brody',
        email: 'jasonbrody@gmail.com',
        phoneNumber: '+526621234569',
        subscribed: [Category.Sports],
        channels: [Channel.SMS]
      },
      {
        name: 'Alex Garcia',
        email: 'alexgarcia@gmail.com',
        phoneNumber: '+526621234570',
        subscribed: [Category.Sports, Category.Movies, Category.Finance],
        channels: [Channel.Email]
      },
      {
        name: 'Betsy Rodriguez',
        email: 'betsyrodriguez@gmail.com',
        phoneNumber: '+526621234571',
        subscribed: [Category.Finance],
        channels: [Channel.SMS, Channel.Push, Channel.Email]
      },
      {
        name: 'Lilly Smith',
        email: 'lillysmith@gmail.com',
        phoneNumber: '+526621234572',
        subscribed: [Category.Sports, Category.Movies, Category.Finance],
        channels: [Channel.SMS, Channel.Push, Channel.Email]
      },
    ]
  })
  console.log('Seed data inserted successfully.')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())