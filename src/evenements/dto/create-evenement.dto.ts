import { IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';

export class CreateEvenementDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  categorie: string;

  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsString()
  @IsNotEmpty()
  lieu: string;

  @IsString()
  @IsNotEmpty()
  ville: string;

  @IsOptional()
  @IsString()
  description?: string;
}
