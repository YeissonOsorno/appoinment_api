
import { IsString, IsOptional, IsInt } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsInt()
  specialtyId?: number;
}
