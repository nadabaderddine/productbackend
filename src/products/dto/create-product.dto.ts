import { IsString, IsNumber, IsEnum } from 'class-validator';
import { TypeSelect } from '../product-type-enum'

export class CreateProductDto {

    @IsString()
    name: string;
    @IsNumber()
    price: number;
    @IsEnum(TypeSelect)
    type: TypeSelect


}