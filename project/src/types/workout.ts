export interface WorkoutData {
  exercises: Exercise[];
  weight: number;
  targetWeight: number;
  calories: number;
  targetCalories: number;
  month: string;
  year: number;
}

export interface Exercise {
  name: string;
  currentWeight: number;
  startWeight: number;
  reps: number;
  sets: number;
  color: string;
}

export interface WhatsAppMessage {
  type: 'workout_update' | 'weight_update' | 'exercise_update';
  data: any;
  timestamp: string;
}