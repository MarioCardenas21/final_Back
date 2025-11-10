import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Cliente } from '../cliente/cliente.entity';
import { Mesa } from '../mesa/mesa.entity';

@Entity()
export class Reserva {
  @PrimaryGeneratedColumn() id!: number;

  @ManyToOne(()=>Cliente, { eager:true })
  @JoinColumn({ name:'cliente_id' })
  cliente!: Cliente;

  @ManyToOne(()=>Mesa, { eager:true })
  @JoinColumn({ name:'mesa_id' })
  mesa!: Mesa;

  @Column() personas!: number;
  @Column({ type:'timestamp' }) inicio!: Date;
  @Column({ type:'timestamp' }) fin!: Date;
  @Column({ default:'CONFIRMADA' }) estado!: string;
  @Column({ type:'text', nullable:true }) notas?: string;
}
