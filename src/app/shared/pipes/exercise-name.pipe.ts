import { Pipe, PipeTransform, inject } from '@angular/core';
import { ExerciseStore } from '../../core/data-access/exercise.store';

/** Exercise id → display name (the id itself if the exercise is unknown). */
@Pipe({ name: 'exerciseName' })
export class ExerciseNamePipe implements PipeTransform {
  private readonly exercises = inject(ExerciseStore);

  transform(id: string): string {
    return this.exercises.get(id)?.name ?? id;
  }
}
