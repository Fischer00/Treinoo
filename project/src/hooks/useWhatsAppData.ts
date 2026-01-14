import { useState, useEffect } from 'react';
import { WorkoutData, Exercise } from '../types/workout';

const defaultExercises: Exercise[] = [
  { name: 'extensora uni', currentWeight: 95, startWeight: 90, reps: 8, sets: 3, color: '#ef4444' },
  { name: 'Panturilha', currentWeight: 140, startWeight: 135, reps: 10, sets: 3, color: '#8b5cf6' },
  { name: 'Stiff', currentWeight: 100, startWeight: 155, reps: 8, sets: 3, color: '#10b981' },
  { name: 'abs', currentWeight: 85, startWeight: 80, reps: 8, sets: 3, color: '#3b82f6' },
  { name: 'Desenvolvimento', currentWeight: 65, startWeight: 60, reps: 8, sets: 3, color: '#f59e0b' }
];

export const useWhatsAppData = () => {
  const [workoutData, setWorkoutData] = useState<WorkoutData>({
    exercises: defaultExercises,
    weight: 73,
    targetWeight: 74.5,
    calories: 2380,
    targetCalories: 2800,
    month: 'Jan',
    year: 2026
  });

  const [lastUpdate, setLastUpdate] = useState<string>('');

  const updateData = (updateData: any) => {
    console.log('=== RECEBENDO ATUALIZAÇÃO ===');
    console.log('Dados recebidos:', updateData);
    
    setWorkoutData(prev => {
      const newData = { ...prev };

      // Atualiza peso
      if (updateData.weight !== undefined) {
        newData.weight = updateData.weight;
        setLastUpdate(`Peso: ${updateData.weight}kg`);
        console.log('Peso atualizado para:', updateData.weight);
      }

      // Atualiza exercícios
      if (updateData.exercise) {
        const { name, weight, reps, sets } = updateData.exercise;
        console.log('Tentando atualizar exercício:', { name, weight, reps, sets });
        console.log('Exercícios disponíveis:', newData.exercises.map(ex => ex.name));
        
        // Busca o exercício
        const exerciseIndex = newData.exercises.findIndex(ex => {
          const exerciseName = ex.name.toLowerCase().trim();
          const searchName = name.toLowerCase().trim();
          
          console.log(`Comparando "${exerciseName}" com "${searchName}"`);
          
          // Verifica correspondências
          const exactMatch = exerciseName === searchName;
          const partialMatch = exerciseName.includes(searchName) || searchName.includes(exerciseName);
          
          console.log(`Exact match: ${exactMatch}, Partial match: ${partialMatch}`);
          
          return exactMatch || partialMatch;
        });
        
        console.log('Índice encontrado:', exerciseIndex);
        
        if (exerciseIndex !== -1) {
          console.log('ANTES:', newData.exercises[exerciseIndex]);
          newData.exercises[exerciseIndex] = {
            ...newData.exercises[exerciseIndex],
            currentWeight: weight,
            reps: reps,
            sets: sets
          };
          console.log('DEPOIS:', newData.exercises[exerciseIndex]);
          setLastUpdate(`${name}: ${weight}kg ${reps}x${sets}`);
        } else {
          console.log('❌ Exercício não encontrado:', name);
          setLastUpdate(`Exercício "${name}" não encontrado`);
        }
      }

      // Atualiza calorias
      if (updateData.calories !== undefined) {
        newData.calories = updateData.calories;
        setLastUpdate(`Calorias: ${updateData.calories}kcal`);
        console.log('Calorias atualizadas para:', updateData.calories);
      }

      console.log('=== DADOS FINAIS ===');
      console.log('Estado final:', newData);
      return newData;
    });
  };

  return {
    workoutData,
    lastUpdate,
    updateData
  };
};