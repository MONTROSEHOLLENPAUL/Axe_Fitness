<template>
                    <div class="exercise-list">
                        <div class="exercise-card" v-for="exercise in exercises" :key="exercise.id">
                            <div class="exercise-header" :style="{background: exercise.color}">
                                <div class="exercise-icon">
                                    <i :class="exercise.icon"></i>
                                </div>
                                <h3>{{ exercise.name }}</h3>
                            </div>
                            <div class="exercise-body">
                                <p><strong>Groupe musculaire:</strong> {{ exercise.muscleGroup }}</p>
                                <div class="exercise-meta">
                                    <span><i class="fas fa-redo"></i> {{ exercise.sets }} séries</span>
                                    <span><i class="fas fa-sync-alt"></i> {{ exercise.reps }} répétitions</span>
                                    <span><i class="fas fa-clock"></i> {{ exercise.rest }}s repos</span>
                                </div>
                                <button class="btn btn-secondary" style="width: 100%;
    margin-top: 15px;
    padding: 4px;
    border-radius: 6px;
    outline: none;
    border: 1px solid rgb(159, 159, 159);
    cursor: pointer;" @click="addToWorkout(exercise)">
                                    Ajouter à ma séance
                                </button>
                            </div>
                        </div>
                    </div>
</template>
<script setup>
import { ref,computed } from "vue";
// Exercices
                const exercises = ref([
                    { id: 1, name: 'Développé couché', muscleGroup: 'Pectoraux, Triceps', sets: 4, reps: '8-12', rest: 90, color: 'linear-gradient(135deg, #3498db, #2980b9)', icon: 'fas fa-dumbbell' },
                    { id: 2, name: 'Squat', muscleGroup: 'Quadriceps, Fessiers', sets: 4, reps: '10-15', rest: 120, color: 'linear-gradient(135deg, #2ecc71, #27ae60)', icon: 'fas fa-walking' },
                    { id: 3, name: 'Traction', muscleGroup: 'Dos, Biceps', sets: 3, reps: '6-10', rest: 90, color: 'linear-gradient(135deg, #e74c3c, #c0392b)', icon: 'fas fa-arrows-alt-v' },
                    { id: 4, name: 'Planche', muscleGroup: 'Abdominaux', sets: 3, reps: '30-60s', rest: 60, color: 'linear-gradient(135deg, #f39c12, #d35400)', icon: 'fas fa-stopwatch' },
                    { id: 5, name: 'Curl biceps', muscleGroup: 'Biceps', sets: 3, reps: '12-15', rest: 60, color: 'linear-gradient(135deg, #9b59b6, #8e44ad)', icon: 'fas fa-dumbbell' },
                    { id: 6, name: 'Leg Press', muscleGroup: 'Jambes', sets: 4, reps: '10-12', rest: 90, color: 'linear-gradient(135deg, #1abc9c, #16a085)', icon: 'fas fa-shoe-prints' }
                ]);
</script>
<style scope>
/* Exercise List */
        .exercise-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }

        .exercise-card {
            background-color: white;
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--shadow);
            transition: transform 0.3s ease;
        }

        .exercise-card:hover {
            transform: translateY(-5px);
        }

        .exercise-header {
            padding: 20px;
            background: linear-gradient(135deg, var(--secondary-color), #2ecc71);
            color: white;
        }

        .exercise-icon {
            font-size: 2rem;
            margin-bottom: 10px;
        }

        .exercise-body {
            padding: 20px;
        }

        .exercise-meta {
            display: flex;
            justify-content: space-between;
            margin-top: 15px;
            color: #666;
        }
</style>