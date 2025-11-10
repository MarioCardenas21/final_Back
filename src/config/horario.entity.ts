import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';
@Entity()
@Unique(['dia_semana'])
export class HorarioLaboral {
  @PrimaryGeneratedColumn() id!: number;
  @Column() dia_semana!: number; // 0..6
  @Column({ type:'time' }) abre!: string;
  @Column({ type:'time' }) cierra!: string;
}
