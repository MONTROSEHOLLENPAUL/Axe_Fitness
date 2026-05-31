<template>
                    <div class="programs-list">
                        <div class="exercise-card" v-for="program in programs" :key="program.id">
                            <div class="exercise-header">
                                <div class="exercise-icon">
                                    <i :class="program.icon"></i>
                                </div>
                                <h3>{{ program.name }}</h3>
                            </div>
                            <div class="exercise-body">
                                <p>{{ program.description }}</p>
                                <div class="exercise-meta">
                                    <span><i class="fas fa-clock"></i> {{ program.duration }} min</span>
                                    <span><i class="fas fa-fire"></i> {{ program.calories }} cal</span>
                                    <span><i class="fas fa-dumbbell"></i> {{ program.difficulty }}</span>
                                </div>
                                <button class="btn btn-primary" style="width: 100%;
    margin-top: 15px;
    padding: 4px;
    border-radius: 6px;
    outline: none;
    border: 1px solid #9f9f9f;cursor: pointer;" @click="startProgram(program)">
                                    Démarrer le programme
                                </button>
                            </div>
                        </div>
                    </div>
</template>
<script setup>
import { ref,computed } from "vue";
// Programmes
                const programs = ref([
                    { id: 1, name: 'Force et puissance', description: 'Programme axé sur le développement de la force musculaire', duration: 60, calories: 450, difficulty: 'Avancé', icon: 'fas fa-weight-hanging' },
                    { id: 2, name: 'Cardio intense', description: 'Entraînement cardiovasculaire pour brûler des calories', duration: 45, calories: 600, difficulty: 'Intermédiaire', icon: 'fas fa-heartbeat' },
                    { id: 3, name: 'Yoga et flexibilité', description: 'Séance de yoga pour améliorer la flexibilité', duration: 50, calories: 300, difficulty: 'Débutant', icon: 'fas fa-spa' },
                    { id: 4, name: 'Full body', description: 'Entraînement complet pour tout le corps', duration: 55, calories: 500, difficulty: 'Intermédiaire', icon: 'fas fa-user' },
                    { id: 5, name: 'HIIT', description: 'Entraînement par intervalles à haute intensité', duration: 30, calories: 400, difficulty: 'Avancé', icon: 'fas fa-bolt' },
                    { id: 6, name: 'Réhabilitation', description: 'Exercices pour récupération et prévention des blessures', duration: 40, calories: 250, difficulty: 'Débutant', icon: 'fas fa-hand-heart' }
                ]);
</script>