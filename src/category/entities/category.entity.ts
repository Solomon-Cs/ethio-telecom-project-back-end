import { ApiProperty } from '@nestjs/swagger';
import { TransactionType } from '@prisma/client';
import { UserEntity } from 'src/users/entities/user.entity';
// import { Exclude } from 'class-transformer';

export class CategoryEntity {
  constructor(partial: Partial<CategoryEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  type: TransactionType;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  createdBy: string;

  @ApiProperty()
  updatedBy: string;

}
