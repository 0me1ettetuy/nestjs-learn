import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';
import { StartsWith } from '../decorators/starts-with.decorator';

export enum TaskTags {
  WORK = 'work',
  SCHOOL = 'school',
  LIFE = 'life',
}

export class CreateTaskDto {
  @IsString({ message: 'field must be a string' })
  @IsNotEmpty({ message: 'field should not be empty' })
  @StartsWith('Task:')
  @Length(2, 40, { message: 'length must be between 2 and 40' })
  title: string;

  @IsString({ message: 'field must be string' })
  @IsOptional()
  description: string;

  @IsInt({ message: 'priority must be int' })
  @IsPositive({ message: 'priority must be positive' })
  @IsOptional()
  priority: number;

  @IsArray({ message: 'tags must be in array format' })
  @IsEnum(TaskTags, { each: true, message: 'invalid tag value' })
  @IsOptional()
  tags: TaskTags[];
}
