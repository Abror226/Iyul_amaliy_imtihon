import { IsInt,  IsString, } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  fullName: string;

  @IsInt()
  age: number;

  
  @IsString()
  course: string;

  @IsString()
  phone: string;

  
}