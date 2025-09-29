import { Product } from './src/products/product.entity';
import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'products_base',
  password: 'sabernada',
  database: 'products_base',
  entities: [Product], 
  migrations: ['src/migrations/*.ts'],
});
