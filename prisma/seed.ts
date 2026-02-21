import { PrismaClient, TransactionType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const categories = [
        {
            name: 'Salary',
            description: 'Monthly salary income',
            type: TransactionType.INCOME,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Freelance',
            description: 'Freelance project income',
            type: TransactionType.INCOME,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Seed',
            description: 'Initial seed money or investment',
            type: TransactionType.INCOME,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Food',
            description: 'Daily food expenses',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Transport',
            description: 'Transportation expenses',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Rent',
            description: 'House rent',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Utilities',
            description: 'Bills like electricity, water, gas, internet',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Entertainment',
            description: 'Movies, games, hobbies, and other fun activities',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Shopping',
            description: 'Clothes, gadgets, or general purchases',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Health',
            description: 'Medical, fitness, or health-related expenses',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
        {
            name: 'Other',
            description: 'Miscellaneous expenses not categorized',
            type: TransactionType.EXPENSE,
            createdBy: 'system',
            updatedBy: 'system',
        },
    ];

    for (const category of categories) {
        await prisma.category.upsert({
            where: { name: category.name },
            update: {},
            create: category,
        });
    }

    console.log('✅ Categories seeded successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });