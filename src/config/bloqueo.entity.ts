import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Bloqueo {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type:'timestamp' }) inicio!: Date;
  @Column({ type:'timestamp' }) fin!: Date;
  @Column({ nullable:true }) motivo?: string;
}
