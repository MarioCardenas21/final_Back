import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Raw } from 'typeorm';

import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);

import { Reserva } from './reserva.entity';
import { Mesa } from '../mesa/mesa.entity';
import { Cliente } from '../cliente/cliente.entity';
import { HorarioLaboral } from '../config/horario.entity';
import { Bloqueo } from '../config/bloqueo.entity';

@Injectable()
export class ReservaService {
  constructor(
    @InjectRepository(Reserva) private repo: Repository<Reserva>,
    @InjectRepository(Mesa) private mesas: Repository<Mesa>,
    @InjectRepository(Cliente) private clientes: Repository<Cliente>,
    @InjectRepository(HorarioLaboral) private horarios: Repository<HorarioLaboral>,
    @InjectRepository(Bloqueo) private bloqueos: Repository<Bloqueo>,
  ) {}

  private slotMinutes() {
    const mins = Number(process.env.DEFAULT_SLOT_MINUTES || 90);
    return Number.isFinite(mins) && mins > 0 ? mins : 90;
  }

  // ------------------ DISPONIBILIDAD (UTC) ------------------
  async disponibilidadPorFecha(fechaISO: string) {
    // Normaliza fecha a UTC (solo fecha)
    const fecha = dayjs.utc(fechaISO);
    if (!fecha.isValid()) return [];

    const h = await this.horarios.findOne({ where: { dia_semana: fecha.day() } });
    if (!h) return [];

    // Abre/cierra en UTC para la MISMA fecha
    const abre = dayjs.utc(`${fecha.format('YYYY-MM-DD')}T${h.abre}:00Z`);
    const cierra = dayjs.utc(`${fecha.format('YYYY-MM-DD')}T${h.cierra}:00Z`);
    if (!abre.isValid() || !cierra.isValid() || !abre.isBefore(cierra)) return [];

    const mins = this.slotMinutes();
    const slots: { inicio: string; fin: string }[] = [];

    let t = abre;
    while (true) {
      const inicio = t;
      const fin = inicio.add(mins, 'minute');
      if (fin.isAfter(cierra)) break;

      // Evita rangos bloqueados (UTC)
      const hayBloqueo = await this.bloqueos.count({
        where: {
          inicio: Raw((a) => `${a} < :fin`, { fin: fin.toDate() }),
          fin: Raw((a) => `${a} > :inicio`, { inicio: inicio.toDate() }),
        },
      });

      if (hayBloqueo === 0) {
        slots.push({ inicio: inicio.toISOString(), fin: fin.toISOString() });
      }

      t = fin;
    }
    return slots;
  }

  // ------------------ HELPERS ------------------
  private async bloqueado(inicio: Date, fin: Date) {
    const count = await this.bloqueos.count({
      where: {
        inicio: Raw((a) => `${a} < :fin`, { fin }),
        fin: Raw((a) => `${a} > :inicio`, { inicio }),
      },
    });
    return count > 0;
  }

  private async validarReserva(mesaId: number, personas: number, inicioISO: string) {
    const mesa = await this.mesas.findOne({ where: { id: mesaId, activa: true } });
    if (!mesa) throw new NotFoundException('Mesa no encontrada');
    if (personas > mesa.capacidad) throw new BadRequestException('Capacidad insuficiente');

    // Inicio/fin en UTC
    const inicio = dayjs.utc(inicioISO);
    if (!inicio.isValid()) throw new BadRequestException('Fecha inválida');
    const fin = inicio.add(this.slotMinutes(), 'minute');

    // Horario del día (UTC)
    const h = await this.horarios.findOne({ where: { dia_semana: inicio.day() } });
    if (!h) throw new BadRequestException('Día no laborable');

    const abre = dayjs.utc(`${inicio.format('YYYY-MM-DD')}T${h.abre}:00Z`);
    const cierra = dayjs.utc(`${inicio.format('YYYY-MM-DD')}T${h.cierra}:00Z`);
    if (inicio.isBefore(abre) || fin.isAfter(cierra)) {
      throw new BadRequestException('Fuera del horario laboral');
    }

    if (await this.bloqueado(inicio.toDate(), fin.toDate())) {
      throw new BadRequestException('Horario bloqueado');
    }

    // Solapes
    const solapes = await this.repo.count({
      where: {
        mesa: { id: mesaId },
        estado: 'CONFIRMADA',
        inicio: Raw((a) => `${a} < :fin`, { fin: fin.toDate() }),
        fin: Raw((a) => `${a} > :inicio`, { inicio: inicio.toDate() }),
      },
    });
    if (solapes > 0) throw new BadRequestException('Mesa ya reservada');

    return { mesa, inicio: inicio.toDate(), fin: fin.toDate() };
  }

  // ------------------ CRUD DE RESERVAS ------------------
  async crear(dto: { mesaId: number; personas: number; clienteId: number; inicio: string; notas?: string }) {
    const cliente = await this.clientes.findOne({ where: { id: dto.clienteId } });
    if (!cliente) throw new NotFoundException('Cliente no existe');

    const { mesa, inicio, fin } = await this.validarReserva(dto.mesaId, dto.personas, dto.inicio);

    const r = this.repo.create({
      cliente,
      mesa,
      personas: dto.personas,
      inicio,
      fin,
      notas: dto.notas,
    });
    return this.repo.save(r);
  }

  async cancelar(id: number) {
    const r = await this.repo.findOne({ where: { id } });
    if (!r) throw new NotFoundException();
    r.estado = 'CANCELADA';
    return this.repo.save(r);
  }

  async reservasDelDia(fechaISO: string) {
    // Rango del día completo en UTC
    const d = dayjs.utc(fechaISO);
    if (!d.isValid()) return [];
    const start = d.startOf('day').toDate();
    const end = d.endOf('day').toDate();
    return this.repo.find({ where: { inicio: Between(start, end) }, order: { inicio: 'ASC' } });
  }

  async historialCliente(clienteId: number) {
    return this.repo.find({ where: { cliente: { id: clienteId } }, order: { inicio: 'DESC' } });
  }
}
