import { IsInt, IsPositive, IsDateString, IsOptional, IsString } from 'class-validator';
export class CreateReservaDto {
  @IsInt() mesaId!: number;
  @IsInt() @IsPositive() personas!: number;
  @IsInt() clienteId!: number;
  @IsDateString() inicio!: string;
  @IsOptional() @IsString() notas?: string;
}
