import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Mesa } from './mesa/mesa.entity';
import { HorarioLaboral } from './config/horario.entity';

const ds = new DataSource({
  type:'postgres',
  host: process.env.DB_HOST,
  port: +(process.env.DB_PORT||5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [Mesa, HorarioLaboral],
  synchronize: true
});

(async ()=>{
  await ds.initialize();
  const mesaRepo = ds.getRepository(Mesa);
  const horRepo = ds.getRepository(HorarioLaboral);
  if(await mesaRepo.count()===0){
    await mesaRepo.save([
      mesaRepo.create({ numero:'M1', capacidad:2 }),
      mesaRepo.create({ numero:'M2', capacidad:4 }),
      mesaRepo.create({ numero:'M3', capacidad:6 })
    ]);
  }
  if(await horRepo.count()===0){
    for(let d=0; d<=6; d++){
      await horRepo.save(horRepo.create({ dia_semana:d, abre:'10:00', cierra:'22:00' }));
    }
  }
  console.log('Seed OK'); process.exit(0);
})();