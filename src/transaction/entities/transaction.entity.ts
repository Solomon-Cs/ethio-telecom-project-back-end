import { ApiProperty } from '@nestjs/swagger';
import { User } from '@prisma/client';
import { UserEntity } from 'src/users/entities/user.entity';
// import { Exclude } from 'class-transformer';

export class TransactionEntity implements User {
  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty()
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  username: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  middleName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  email: string;

  // @Exclude()
  password: string;
}
