import { Injectable, NotFoundException } from '@nestjs/common';
import { TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { SummaryQueryDto } from './dto/summary-query.dto';

@Injectable()
export class SummaryService {
  constructor(private prisma: PrismaService) {}

  // 1️⃣ GET ALL USERS SUMMARY
  async getAllSummary(query: SummaryQueryDto) {
    return this.buildSummary({}, query);
  }

  // 2️⃣ GET SUMMARY BY USER ID
  async getSummaryByUserId(userId: string, query: SummaryQueryDto) {
    const userExists = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!userExists) {
      throw new NotFoundException('User not found');
    }

    return this.buildSummary({ userId }, query);
  }

  // 🔥 Shared Summary Logic
  private async buildSummary(baseWhere: any, query: SummaryQueryDto) {
    const { startDate, endDate } = query;

    const where: any = { ...baseWhere };

    // 📅 Date filter
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    // ================================
    // 1️⃣ TOTAL INCOME & EXPENSE
    // ================================
    const [incomeResult, expenseResult] = await Promise.all([
      this.prisma.transaction.aggregate({
        where: { ...where, type: TransactionType.INCOME },
        _sum: { amount: true },
      }),
      this.prisma.transaction.aggregate({
        where: { ...where, type: TransactionType.EXPENSE },
        _sum: { amount: true },
      }),
    ]);

    const totalIncome = Number((incomeResult._sum.amount ?? 0).toFixed(2));

    const totalExpense = Number((expenseResult._sum.amount ?? 0).toFixed(2));

    const balance = Number((totalIncome - totalExpense).toFixed(2));

    // ==========================================
    // 2️⃣ GROUP BY CATEGORY + TYPE (IMPORTANT)
    // ==========================================
    const grouped = await this.prisma.transaction.groupBy({
      by: ['category', 'type'],
      where,
      _sum: {
        amount: true,
      },
    });

    // Get category details
    const categories = await this.prisma.category.findMany({
      where: {
        name: { in: grouped.map((g) => g.category) },
      },
    });

    // ==========================================
    // 3️⃣ MERGE INCOME & EXPENSE PER CATEGORY
    // ==========================================
    const groupedByCategory = categories.map((category) => {
      const categoryTransactions = grouped.filter(
        (g) => g.category === category.name,
      );

      let income = 0;
      let expense = 0;

      categoryTransactions.forEach((transaction) => {
        const amount = Number(transaction._sum.amount ?? 0);

        if (transaction.type === TransactionType.INCOME) {
          income += amount;
        }

        if (transaction.type === TransactionType.EXPENSE) {
          expense += amount;
        }
      });

      return {
        categoryId: category.id,
        categoryName: category.name,
        categoryType: category.type,
        totalIncomes: Number(income.toFixed(2)),
        totalExpenses: Number(expense.toFixed(2)),
      };
    });

    return {
      summary: {
        totalIncome,
        totalExpense,
        balance,
      },
      groupedByCategory,
    };
  }
}
