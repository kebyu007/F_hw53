import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './models/users.model';
import { Product } from '../products/models/products.model';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly model: typeof User) {}

  async getAll() {
    return this.model.findAll({ include: [Product] });
  }

  async getOne(id: number) {
    const user = await this.model.findByPk(id, { include: [Product] });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async create(dto: CreateUserDto) {
    return this.model.create({ ...dto });
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.getOne(id);
    return user.update(dto);
  }

  async remove(id: number) {
    const user = await this.getOne(id);
    await user.destroy();
    return { success: true };
  }
}
