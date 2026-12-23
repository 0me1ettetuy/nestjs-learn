import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export class ReviewDto {
  // Required
  @IsUUID('4')
  movieId: string;

  @IsString()
  @IsNotEmpty()
  text: string;

  // Optional
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(10)
  rating?: number;
}
