import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './models/products.model';
import { User } from '../users/models/users.model';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product) private readonly model: typeof Product) {}

  async getAll() {
    return this.model.findAll({ include: [User] });
  }

  async getOne(id: number) {
    const product = await this.model.findByPk(id, { include: [User] });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(dto: CreateProductDto) {
    return this.model.create({ ...dto });
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.getOne(id);
    return product.update(dto);
  }

  async remove(id: number) {
    const product = await this.getOne(id);
    await product.destroy();
    return { success: true };
  }
}
