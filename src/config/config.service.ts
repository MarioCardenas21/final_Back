import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorarioLaboral } from './horario.entity';
import { Bloqueo } from './bloqueo.entity';

@Injectable()
export class ConfigServiceNegocio {
  constructor(
    @InjectRepository(HorarioLaboral) private horarios: Repository<HorarioLaboral>,
    @InjectRepository(Bloqueo) private bloqueos: Repository<Bloqueo>,
  ){}
  listHorarios(){ return this.horarios.find({ order:{ dia_semana:'ASC' } }); }
  setHorario(dia_semana:number, abre:string, cierra:string){
    return this.horarios.save(this.horarios.create({ dia_semana, abre, cierra }));
  }
  listBloqueos(){ return this.bloqueos.find({ order:{ inicio:'DESC' } }); }
  addBloqueo(b:Partial<Bloqueo>){ return this.bloqueos.save(this.bloqueos.create(b)); }
  delBloqueo(id:number){ return this.bloqueos.delete(id); }
}
