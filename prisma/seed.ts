import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  try {
    // Clean up existing data if needed
    await prisma.notification.deleteMany({});
    await prisma.message.deleteMany({});
    await prisma.application.deleteMany({});
    await prisma.skill.deleteMany({});
    await prisma.portfolioItem.deleteMany({});
    await prisma.portfolio.deleteMany({});
    await prisma.rating.deleteMany({});
    await prisma.project.deleteMany({});
    await prisma.freelancerProfile.deleteMany({});
    await prisma.businessProfile.deleteMany({});
    await prisma.user.deleteMany({});
    
    console.log('Database cleaned');

    // Create a test freelancer user
    const freelancerPassword = await bcrypt.hash('password123', 12);
    const freelancer = await prisma.user.create({
      data: {
        name: 'John Developer',
        email: 'freelancer@test.com',
        password: freelancerPassword,
        role: 'FREELANCER',
        freelancerProfile: {
          create: {
            bio: 'Experienced web developer specializing in React and Node.js',
            experienceLevel: 4,
            hourlyRate: 50,
            skills: {
              create: [
                { name: 'React', level: 5 },
                { name: 'Node.js', level: 4 },
                { name: 'TypeScript', level: 4 }
              ]
            }
          }
        }
      }
    });
    
    console.log('Created freelancer:', freelancer.email);
    
    // Create a test business user
    const businessPassword = await bcrypt.hash('password123', 12);
    const business = await prisma.user.create({
      data: {
        name: 'Jane Smith',
        email: 'business@test.com',
        password: businessPassword,
        role: 'BUSINESS',
        businessProfile: {
          create: {
            companyName: 'Tech Innovations Inc',
            description: 'A leading technology solutions provider',
            website: 'https://example.com',
            industry: 'Technology'
          }
        }
      }
    });
    
    console.log('Created business:', business.email);

    // Create a sample project
    const project = await prisma.project.create({
      data: {
        title: 'E-commerce Website Development',
        description: 'Looking for a skilled developer to build an e-commerce website with React frontend and Node.js backend.',
        budget: 5000,
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        businessId: business.id,
        status: 'OPEN'
      }
    });
    
    console.log('Created project:', project.title);

    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  }); 