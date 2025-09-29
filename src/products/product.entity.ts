import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { TypeSelect } from './product-type-enum';



@Entity({ name: 'product' })  // Cette annotation transforme la classe en table PostgreSQL
export class Product {
    @PrimaryGeneratedColumn()  // Clé primaire auto-incrémentée
    id: number;

    @Column()
    name: string;

    @Column('decimal')
    price: number;

    @Column({
        type: "enum",
        enum: TypeSelect,
        default: TypeSelect.fashion,
    })
    type: TypeSelect
}

