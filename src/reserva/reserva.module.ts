import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reserva } from './reserva.entity';
import { Mesa } from '../mesa/mesa.entity';
import { Cliente } from '../cliente/cliente.entity';
import { HorarioLaboral } from '../config/horario.entity';
import { Bloqueo } from '../config/bloqueo.entity';
import { ReservaService } from './reserva.service';
import { ReservaController } from './reserva.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Reserva, Mesa, Cliente, HorarioLaboral, Bloqueo])],
  providers: [ReservaService],
  controllers: [ReservaController]
})
export class ReservaModule {}
