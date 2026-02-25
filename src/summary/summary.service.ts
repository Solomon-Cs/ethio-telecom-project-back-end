import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { TransactionType } from '@prisma/client';

@Injectable()
export class SummaryService {
  constructor(private prisma: PrismaService) {}

  // ✅ 1️⃣ GET ALL USERS SUMMARY
  async getAllSummary(query: SummaryQueryDto) {
    return this.buildSummary({}, query);
  }

  // ✅ 2️⃣ GET SUMMARY BY USER ID
  async getSummaryByUserId(userId: string, query: SummaryQueryDto) {
    const userExists = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!userExists) {
      throw new NotFoundException('User not found');
    }

    return this.buildSummary({ userId }, query);
  }

  // 🔥 Shared Summary Logic (Reusable)
  private async buildSummary(baseWhere: any, query: SummaryQueryDto) {
    const { startDate, endDate } = query;

    const where: any = { ...baseWhere };

    // Date filter
    if (startDate || endDate) {
      where.date = {};

      if (startDate) {
        where.date.gte = new Date(startDate);
      }

      if (endDate) {
        where.date.lte = new Date(endDate);
      }
    }

    // Aggregate totals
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

    const totalIncome = incomeResult._sum.amount ?? 0;
    const totalExpense = expenseResult._sum.amount ?? 0;
    const balance = totalIncome - totalExpense;

    // Group by category
    const grouped = await this.prisma.transaction.groupBy({
      by: ['category'],
      where,
      _sum: { amount: true },
    });
    console.log('🚀 ~ SummaryService ~ buildSummary ~ grouped:', grouped);

    const categories = await this.prisma.category.findMany({
      where: {
        name: { in: grouped.map((g) => g.category) },
      },
    });
    console.log('🚀 ~ SummaryService ~ buildSummary ~ categories:', categories);

    const groupedByCategory = grouped.map((group) => {
      const category = categories.find((c) => c.name === group.category);

      return {
        categoryName: category?.name ?? category?.name ?? group.category,
        categoryType: category?.type ?? category?.type ?? 'Unknown',
        totalAmount: group._sum.amount ?? 0,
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
