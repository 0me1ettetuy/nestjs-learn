import { MovieEntity } from 'src/movie/entities/movie.entity';
import { decimalToNumber } from 'src/config/decimal.transformer';
import type { Relation } from 'typeorm';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'reviews' })
export class ReviewEntity {
  // Auto
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Required
  @Column({
    name: 'text',
    type: 'text',
  })
  text: string;

  // Optional
  @Column({
    name: 'rating',
    type: 'decimal',
    precision: 3,
    scale: 1,
    default: 0.0,
    transformer: decimalToNumber,
  })
  rating: number;

  // Relations
  @ManyToOne(() => MovieEntity, (movie) => movie.reviews, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'movie_id' })
  movie: Relation<MovieEntity>;
}
