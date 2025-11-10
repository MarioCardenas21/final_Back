import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HorarioLaboral } from './horario.entity';
import { Bloqueo } from './bloqueo.entity';
import { ConfigServiceNegocio } from './config.service';
import { ConfigController } from './config.controller';

@Module({
  imports: [TypeOrmModule.forFeature([HorarioLaboral, Bloqueo])],
  providers: [ConfigServiceNegocio],
  controllers: [ConfigController],
  exports: [TypeOrmModule]
})
export class ConfigNegocioModule {}
