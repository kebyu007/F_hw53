import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { validate } from './core/config/env.validation';
import configuration from './core/config/configuration';
import { User } from './module/users/models/users.model';
import { UsersModule } from './module/users/users.module';
import { ProductsModule } from './module/products/products.module';
import { Product } from './module/products/models/products.model';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validate,
      load: [configuration],
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      models: [User, Product],
      autoLoadModels: true,
      sync: { alter: true, force: process.env.NODE_ENV === 'development' },
    }),
    UsersModule,
    ProductsModule,
  ],
})
export class AppModule {}
