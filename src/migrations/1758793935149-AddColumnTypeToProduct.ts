import { MigrationInterface, QueryRunner } from "typeorm";

export class AddColumnTypeToProduct1758793935149 implements MigrationInterface {
    name = 'AddColumnTypeToProduct1758793935149'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."product_type_enum" AS ENUM('fashion', 'grocery')`);
        await queryRunner.query(`ALTER TABLE "product" ADD "type" "public"."product_type_enum" NOT NULL DEFAULT 'fashion'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "type"`);
        await queryRunner.query(`DROP TYPE "public"."product_type_enum"`);
    }

}
