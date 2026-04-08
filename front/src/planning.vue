<template>
                    <div class="planning-grid">
                 
							 <table >
							    <thead>
							      <tr>
							       <th v-for="(day,index) in planning" :key="index" class="day-name" scope="col">{{ day.name }}</th>
							      </tr>
							    </thead>
								<tbody>
							   <tr>
							     <td v-for="(day,index) in planning" :key="index" class="day-training">{{ day.training }}</td>
							   </tr>
							   <tr>
							     <td v-for="(day,index) in planning" :key="index" class="day-status"><i v-if="day.completed"  class="fas fa-check"></i></td>
							   </tr>
							   </tbody>
							   
							</table>
                        
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Entraînement du Jeu</h3>
                            <button class="btn btn-primary" @click="markDayComplete(selectedDay)">
                                Marquer comme terminé
                            </button>
                        </div>
                        <div class="exercise-list" style="grid-template-columns: 1fr;">
                            <div class="exercise-item">
                                <div class="exercise-icon">
                                    <!--<i :class="exercise.icon"></i>-->
                                </div>
                                <div class="exercise-info">
                                    <h4>Développé couché</h4>
                                    <p> exercise.description </p>
                                    <div class="exercise-meta">
                                        <span><i class="fas fa-redo"></i> 4 séries</span>
                                        <span> | </span>
                                        <span><i class="fas fa-sync-alt"></i>8-12 répétitions</span>
                                        <span> | </span>
                                        <span><i class="fas fa-clock"></i> 90s repos</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
</template>
<script setup>
import { ref,computed } from "vue";
// Planning
                const planning = ref([
                    { id: 1, name: 'Lun', training: 'Force', active: false, completed: true, exercises: [1, 5] },
                    { id: 2, name: 'Mar', training: 'Cardio', active: false, completed: true, exercises: [2] },
                    { id: 3, name: 'Mer', training: 'Repos', active: false, completed: true, exercises: [] },
                    { id: 4, name: 'Jeu', training: 'Full body', active: true, completed: false, exercises: [1, 2, 4] },
                    { id: 5, name: 'Ven', training: 'Yoga', active: false, completed: false, exercises: [] },
                    { id: 6, name: 'Sam', training: 'Force', active: false, completed: false, exercises: [1, 3, 5] },
                    { id: 7, name: 'Dim', training: 'Repos', active: false, completed: false, exercises: [] }
                ]);
</script>