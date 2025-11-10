import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ConfigServiceNegocio } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private svc: ConfigServiceNegocio) {}
  @Get('horarios') horarios(){ return this.svc.listHorarios(); }
  @Post('horarios') setHorario(@Body() b:any){ return this.svc.setHorario(b.dia_semana, b.abre, b.cierra); }
  @Get('bloqueos') bloqueos(){ return this.svc.listBloqueos(); }
  @Post('bloqueos') addBloqueo(@Body() b:any){ return this.svc.addBloqueo(b); }
  @Delete('bloqueos/:id') delBloqueo(@Param('id') id:string){ return this.svc.delBloqueo(+id); }
}
