import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create multiple users
  const users = [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
    },
    {
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      password: 'password456',
    },
  ];

  await prisma.user.createMany({
    data: users,
    skipDuplicates: true, // Skip creating a user if an email already exists
  });

  console.log(`Created ${users.length} users.`);

  // Find John Doe to associate posts
  const john = await prisma.user.findUnique({ where: { email: 'john.doe@example.com' } });

  if (john) {
    // Create a post associated with John Doe
    const post = await prisma.post.create({
      data: {
        title: 'John\'s First Post',
        content: 'This is the content of John\'s first post.',
        authorId: john.id,
      },
    });
    console.log(`Created post with ID: ${post.id}`);
  }

  // Find Jane Doe to associate posts
  const jane = await prisma.user.findUnique({ where: { email: 'jane.doe@example.com' } });

  if (jane) {
    // Create a post associated with Jane Doe
    const post = await prisma.post.create({
      data: {
        title: 'Jane\'s First Post',
        content: 'This is the content of Jane\'s first post.',
        authorId: jane.id,
      },
    });
    console.log(`Created post with ID: ${post.id}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

