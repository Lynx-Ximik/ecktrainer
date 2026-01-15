import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { EcgFilm } from './ecg-film.entity';
import { Pathology } from './pathology.entity';

export interface PathologyCoordinates {
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
}

@Entity('film_pathologies')
export class FilmPathology {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'film_id' })
  filmId: string;

  @ManyToOne(() => EcgFilm, (film) => film.filmPathologies, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'film_id' })
  film: EcgFilm;

  @Column({ name: 'pathology_id' })
  pathologyId: string;

  @ManyToOne(() => Pathology, (pathology) => pathology.filmPathologies, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'pathology_id' })
  pathology: Pathology;

  @Column({ type: 'jsonb', nullable: true })
  coordinates: PathologyCoordinates;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
