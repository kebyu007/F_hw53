import { Product } from '@/module/products/models/products.model';
import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'users', timestamps: true, paranoid: true })
export class User extends Model {
  @Column({ type: DataType.STRING })
  name: string;

  @Column({ type: DataType.SMALLINT })
  age: number;

  @Column({ type: DataType.STRING })
  email: string;

  @HasMany(() => Product)
  product: Product[];
}
