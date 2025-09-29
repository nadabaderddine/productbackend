import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveStockProduct1758791879045 implements MigrationInterface {
    name = 'RemoveStockProduct1758791879045'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "stock"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" ADD "stock" integer NOT NULL`);
    }

}
