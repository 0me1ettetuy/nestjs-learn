import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  Length,
  Matches,
  MinLength,
} from 'class-validator';

export enum TaskTags {
  WORK = 'work',
  SCHOOL = 'school',
  LIFE = 'life',
}

export class CreateTaskDto {
  @IsString({ message: 'field must be a string' })
  @IsNotEmpty({ message: 'field should not be empty' })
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

  @IsString({ message: 'password must be string format' })
  @MinLength(6, { message: 'must be longer than 6' })
  @Matches(/^(?=.*[A-Z])(?=.*[0-9]).+$/, {
    message: 'must include one uppercase, one number',
  })
  password: string;

  @IsUrl(
    {
      require_protocol: true, // checks if its valid
      host_whitelist: ['youtube.com'], // accepts only this val
    },
    { message: 'invalid url' },
  )
  url: string;

  @IsUUID('4', { message: 'invalid uuid format' })
  uuid: string;
}
