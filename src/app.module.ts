import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TransactionModule } from './transaction/transaction.module';
import { CategoryModule } from './category/category.module';
import { SummaryModule } from './summary/summary.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, TransactionModule, CategoryModule, SummaryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
