import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { MesaService } from './mesa.service';

@Controller('mesas')
export class MesaController {
  constructor(private svc: MesaService) {}
  @Get() all(){ return this.svc.findAll(); }
  @Post() create(@Body() b:any){ return this.svc.create(b); }
  @Patch(':id') update(@Param('id') id:string, @Body() b:any){ return this.svc.update(+id, b); }
  @Delete(':id') del(@Param('id') id:string){ return this.svc.remove(+id); }
}
