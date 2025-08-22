import { BaseEntity } from '../../../common/entities/base.entity';
import { PasswordHelper } from '../../../utils/password.helper';
import { BeforeCreate, BeforeUpdate, Entity, Property } from '@mikro-orm/core';

@Entity({ tableName: 'users' })
export class User extends BaseEntity {
  @Property({ columnType: 'varchar', length: 150, unique: true })
  email!: string;

  @Property({ columnType: 'varchar', length: 100 })
  username: string;

  @Property({ columnType: 'varchar', length: 255 })
  password!: string;

  @Property({ columnType: 'varchar', length: 50, default: 'cashier' })
  role!: string;

  @BeforeCreate()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.isPasswordHashed()) {
      this.password = await PasswordHelper.hashPassword(this.password);
    }
  }

  private isPasswordHashed(): boolean {
    return /^\$2[aby]\$\d+\$/.test(this.password);
  }
}
