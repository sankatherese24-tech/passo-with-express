const{ PrismaClient} = require('@prisma/client');

const Prisma = new PrismaClient();

// Test Connection
Prisma.$connect()
.then(() => console.log(' Prisma connected to database'))
.catch((err) => console.error('Prisma coonection failed:',err));





module.exports = Prisma;
