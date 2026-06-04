import { PrismaClient, CategoryType, AccountType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { id: "seed-sueldo" },
      update: {},
      create: { id: "seed-sueldo", name: "Sueldo", type: CategoryType.Ingreso },
    }),
    prisma.category.upsert({
      where: { id: "seed-ventas" },
      update: {},
      create: { id: "seed-ventas", name: "Ventas", type: CategoryType.Ingreso },
    }),
    prisma.category.upsert({
      where: { id: "seed-super" },
      update: {},
      create: { id: "seed-super", name: "Supermercado", type: CategoryType.Egreso },
    }),
    prisma.category.upsert({
      where: { id: "seed-comidas" },
      update: {},
      create: { id: "seed-comidas", name: "Comidas fuera", type: CategoryType.Egreso },
    }),
    prisma.category.upsert({
      where: { id: "seed-farmacia" },
      update: {},
      create: { id: "seed-farmacia", name: "Farmacia", type: CategoryType.Ambos },
    }),
  ]);

  await Promise.all([
    prisma.account.upsert({
      where: { id: "seed-atlas" },
      update: {},
      create: {
        id: "seed-atlas",
        name: "tc atlas",
        type: AccountType.Tarjeta,
        debtBalance: 0,
      },
    }),
    prisma.account.upsert({
      where: { id: "seed-continental" },
      update: {},
      create: {
        id: "seed-continental",
        name: "tc continental",
        type: AccountType.Tarjeta,
        debtBalance: 0,
      },
    }),
  ]);

  console.log(`Seed: ${categories.length} categorías`);
}

main()
  .finally(() => prisma.$disconnect());
