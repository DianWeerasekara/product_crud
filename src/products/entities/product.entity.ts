import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({
        type: 'varchar',
        length: 150
    })
    name!: string;

    @Column({
        type: 'text',
        nullable: true
    })
    description!: string;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2
    })
    price!: number;

    @Column({
        type: 'int',
        default: 0
    })
    quantity!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}