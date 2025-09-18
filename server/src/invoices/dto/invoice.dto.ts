import { IsString, IsNumber, IsBoolean, IsDateString, IsOptional } from 'class-validator';

export class CreateInvoiceDto {
  @IsString()
  vendorName: string;

  @IsNumber()
  amount: number;

  @IsDateString()
  dueDate: string;

  @IsString()
  description: string;

  @IsBoolean()
  @IsOptional()
  paid?: boolean;
}

export class UpdateInvoiceDto {
  @IsString()
  @IsOptional()
  vendorName?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  paid?: boolean;
}