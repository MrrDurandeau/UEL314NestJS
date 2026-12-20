import { IsString, IsNotEmpty, IsDateString, IsOptional, IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateBilletDto {
  @IsInt()
  eventId: number;

  @IsString()
  @IsNotEmpty()
  client: string;

  @IsOptional()
  @IsString()
  classe?: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  prix: number;

  @IsDateString()
  @IsNotEmpty()
  dateAchat: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  numeroPlace?: number;
}