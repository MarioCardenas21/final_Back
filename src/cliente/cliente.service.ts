import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './cliente.entity';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,
  ) {}

  findAll() {
    return this.clienteRepo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const cliente = await this.clienteRepo.findOne({ where: { id } });
    if (!cliente) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
    return cliente;
  }

  create(data: Partial<Cliente>) {
    const nuevo = this.clienteRepo.create(data);
    return this.clienteRepo.save(nuevo);
  }

  async update(id: number, data: Partial<Cliente>) {
    const cliente = await this.findOne(id);
    Object.assign(cliente, data);
    return this.clienteRepo.save(cliente);
  }

  async remove(id: number) {
    const cliente = await this.findOne(id);
    await this.clienteRepo.remove(cliente);
    return { message: `Cliente ${id} eliminado correctamente` };
  }
}
