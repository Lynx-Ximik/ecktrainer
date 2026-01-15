import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { EcgFilm } from './ecg-film.entity';

export interface SelectedPathologyData {
  pathologyId: string;
  coordinates?: {
    x: number;
    y: number;
    width?: number;
    height?: number;
    radius?: number;
  };
}

export interface AttemptResult {
  correct: string[];
  incorrect: string[];
  missed: string[];
  totalScore: number;
  maxScore: number;
  percentage: number;
}

@Entity('attempts')
export class Attempt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', nullable: true })
  userId: string;

  @ManyToOne(() => User, (user) => user.attempts, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'film_id' })
  filmId: string;

  @ManyToOne(() => EcgFilm, (film) => film.attempts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'film_id' })
  film: EcgFilm;

  @Column({ type: 'jsonb' })
  selectedPathologies: SelectedPathologyData[];

  @Column({ type: 'jsonb', nullable: true })
  result: AttemptResult;

  @Column({ type: 'float', default: 0 })
  score: number;

  @Column({ name: 'time_spent', type: 'int', nullable: true })
  timeSpent: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
