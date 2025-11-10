import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Mesa {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ unique: true }) numero!: string;
  @Column() capacidad!: number;
  @Column({ nullable: true }) ubicacion?: string;
  @Column({ default: true }) activa!: boolean;
}
