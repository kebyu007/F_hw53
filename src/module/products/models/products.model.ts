import { User } from '@/module/users/models/users.model';
import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';

@Table({ tableName: 'products', timestamps: true, paranoid: true })
export class Product extends Model {
  @Column({ type: DataType.STRING, unique: true })
  title: string;

  @Column({ type: DataType.STRING })
  description: string;

  @Column({ type: DataType.DECIMAL(10, 2) })
  price: number;

  @ForeignKey(() => User)
  @Column
  userID: Number;

  @BelongsTo(() => User)
  user: User;
}
