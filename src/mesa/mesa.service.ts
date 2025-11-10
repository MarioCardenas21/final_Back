import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mesa } from './mesa.entity';

@Injectable()
export class MesaService {
  constructor(@InjectRepository(Mesa) private repo: Repository<Mesa>) {}
  findAll(){ return this.repo.find({ order: { numero:'ASC' } }); }
  create(data: Partial<Mesa>){ return this.repo.save(this.repo.create(data)); }
  async update(id:number, data: Partial<Mesa>){
    const m = await this.repo.findOne({ where:{ id } }); if(!m) throw new NotFoundException();
    Object.assign(m, data); return this.repo.save(m);
  }
  async remove(id:number){ await this.repo.delete(id); return { ok:true }; }
}
