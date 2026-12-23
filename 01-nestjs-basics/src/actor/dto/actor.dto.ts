import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class ActorDto {
  // Required
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  name: string;
}
