import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { TransactionType } from '@prisma/client';

@Injectable()
export class SummaryService {
  constructor(private prisma: PrismaService) {}

  async getSummary(userId: string, query: SummaryQueryDto) {
    const { startDate, endDate } = query;

    const where: any = { userId };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate);
      }
      if (endDate) {
        where.date.lte = new Date(endDate);
      }
    }

    // 1️⃣ Aggregate totals
    const [income, expense] = await Promise.all([
      this.prisma.transaction.aggregate({
        where: { ...where, type: TransactionType.INCOME },
        _sum: { amount: true },
      }),
      this.prisma.transaction.aggregate({
        where: { ...where, type: TransactionType.EXPENSE },
        _sum: { amount: true },
      }),
    ]);

    const totalIncome = income._sum.amount ?? 0;
    const totalExpense = expense._sum.amount ?? 0;

    // 2️⃣ Group by category
    // const groupedByCategory = await this.prisma.transaction.groupBy({
    //   by: ['categoryId'],
    //   where,
    //   _sum: { amount: true },
    // });

    return {
      summary: {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
      },
      // groupedByCategory,
    };
  }
}
