import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create.transaction.dto';
import { UpdateTransactionDto } from './dto/update.transaction.dto';

@Injectable()
export class TransactionService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateTransactionDto) {
        return this.prisma.transaction.create({
            data: dto,
        });
    }

    async findAll() {
        return this.prisma.transaction.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { id },
        });

        if (!transaction) {
            throw new NotFoundException('Transaction not found');
        }

        return transaction;
    }

    async update(id: string, dto: UpdateTransactionDto) {
        await this.findOne(id);

        return this.prisma.transaction.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string) {
        await this.findOne(id);

        return this.prisma.transaction.delete({
            where: { id },
        });
    }
}