const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$queryRaw`SELECT NOW()`;
  console.log("SUCCESS:");
  console.log(result);
}

main()
  .catch((e) => {
    console.error("PRISMA ERROR:");
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
