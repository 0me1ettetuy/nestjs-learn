import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class UpdateTaskDto {
  @IsString({ message: 'field must be a string' })
  @IsNotEmpty({ message: 'field should not be empty' })
  @Length(2, 40, { message: 'length must be between 2 and 40' })
  title: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsBoolean({ message: 'field must be boolean' })
  isCompleted: boolean;
}
