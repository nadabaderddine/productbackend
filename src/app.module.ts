import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsController } from './cats/cats.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/product.entity';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
@Module({
  imports: [

 TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'products_base',     // ton utilisateur PostgreSQL
      password: 'sabernada',  // le mot de passe
      database: 'products_base',     // nom de la base
      entities: [Product],           // tes entités (tables)
      synchronize: false,             // true pour créer les tables automatiquement
    }),
    TypeOrmModule.forFeature([Product]),

  ],
  controllers: [AppController, CatsController,ProductsController],
  providers: [AppService,ProductsService],
})
export class AppModule {}
