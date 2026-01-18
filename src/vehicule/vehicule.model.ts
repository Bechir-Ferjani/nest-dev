import { Column, Entity, ObjectId, ObjectIdColumn } from "typeorm";
import { IsString, IsNumber, IsBoolean, Min, IsPositive } from "class-validator";

@Entity()
export class Vehicule {
    @ObjectIdColumn()
    _id?: ObjectId;

    @Column()
    @IsString()
    Brand: string;

    @Column()
    @IsString()
    Model: string;

    @Column()
    @IsNumber()
    @Min(2000, { message: "L'année doit être >= 2000" })
    Year: number;

    @Column()
    @IsNumber()
    @IsPositive({ message: "Le prix/jour doit être positif" })
    PricePerDay: number;

    @Column()
    @IsBoolean()
    Available: boolean;
}