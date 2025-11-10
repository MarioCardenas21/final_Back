import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ReservaService } from './reserva.service';
import { CreateReservaDto } from './dto/create-reserva.dto';

@Controller('reservas')
export class ReservaController {
  constructor(private svc: ReservaService){}
  @Get('disponibilidad') disponibilidad(@Query('fecha') fecha:string){
    return this.svc.disponibilidadPorFecha(fecha);
  }
  @Get('del-dia') delDia(@Query('fecha') fecha:string){
    return this.svc.reservasDelDia(fecha);
  }
  @Get('historial-cliente/:id') historial(@Param('id') id:string){
    return this.svc.historialCliente(+id);
  }
  @Post() crear(@Body() dto: CreateReservaDto){
    return this.svc.crear(dto as any);
  }
  @Patch(':id/cancelar') cancelar(@Param('id') id:string){
    return this.svc.cancelar(+id);
  }
}
