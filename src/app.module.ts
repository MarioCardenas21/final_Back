
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClienteModule } from './cliente/cliente.module';
import { ConfigNegocioModule } from './config/config.module';
import { MesaModule } from './mesa/mesa.module';
import { ReservaModule } from './reserva/reserva.module';
import { Bloqueo } from './config/bloqueo.entity';
import { HorarioLaboral } from './config/horario.entity';
import { Mesa } from './mesa/mesa.entity';
import { Reserva } from './reserva/reserva.entity';
import { Cliente } from './cliente/cliente.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASS'),
        database: configService.get<string>('DB_NAME'),
        entities: [Bloqueo, HorarioLaboral, Mesa, Reserva, Cliente],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    ClienteModule,
    ConfigNegocioModule,
    MesaModule,
    ReservaModule,
  ],
})
export class AppModule {}
