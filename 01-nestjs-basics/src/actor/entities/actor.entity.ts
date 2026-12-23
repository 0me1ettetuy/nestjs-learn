import { MovieEntity } from 'src/movie/entities/movie.entity';
import type { Relation } from 'typeorm';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'actors' })
export class ActorEntity {
  // Auto
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Required
  @Column({
    name: 'actor',
    type: 'varchar',
    length: 64,
  })
  name: string;

  // Relations
  @ManyToMany(() => MovieEntity, (movie) => movie.actors)
  movies: Relation<MovieEntity[]>;
}
