<template>
                    <div class="planning-grid">
                 
							 <table>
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
                            <h3 class="card-title">Game Training</h3>
                            <button class="btn btn-primary" @click="markDayComplete(selectedDay)" v-if="!selectedDay.completed">
                                Mark as Complete
                            </button>
                        </div>
                        <!--<div class="exercise-list" style="grid-template-columns: 1fr;">
                            <div class="exercise-item">
                                <div class="exercise-icon">
                                    <i :class="exercise.icon"></i>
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
                        </div>-->
                    </div>
</template>
<script setup>
import { ref,computed,onMounted} from "vue";
import {personalInfor} from './stores/user.js';
const selectedDay = ref(0);

//const daysActiveArr = personalInfor.value.sessionsDays;
const exercicesArr = personalInfor.value.exercises;
//const programsArr = personalInfor.value.programs;
//console.log(`daysActive:${daysActiveArr}\nexercices:${exercicesArr}\nprograms:${programsArr}`);


                const planning = ref([
                    { id: 1, name: 'Mon', training: ['Force'], active: false, completed: false, exercises: [1, 5] },
                    { id: 2, name: 'Tue', training: ['Cardio'], active: false, completed: false, exercises: [2] },
                    { id: 3, name: 'Wed', training: ['Repos'], active: false, completed: false, exercises: [] },
                    { id: 4, name: 'Thu', training: ['Full body'], active: false, completed: false, exercises: [1, 2, 4] },
                    { id: 5, name: 'Frid', training: ['Yoga'], active: false, completed: false, exercises: [] },
                    { id: 6, name: 'Sat', training: ['Force'], active: false, completed: false, exercises: [1, 3, 5] },
                    { id: 7, name: 'Sun', training: ['Repos'], active: false, completed: false, exercises: [] }
                ]);


        const daysActive = (userSelectedDays) => {
           return planning.value.map(day => {
                const isActive = userSelectedDays.includes(day.name);

        if (isActive) {
            let trainingLabel = day.training;
            const trainingArray = Array.isArray(trainingLabel) 
                ? personalInfor.value.programs.join(', ') 
                : [trainingLabel];

            return {
                ...day,
                training: trainingArray,
                completed: !true, 
                active: true,
                exercises: day.exercises.length > 0 ? day.exercises : (personalInfor.value?.exercises || []) 
            };
        } else {
            return {
                ...day,
                training: "Empty",
                completed: false,
                active: false,
                exercises: []
            };
        }
    });
};


const userSelected = personalInfor.value.sessionsDays.map(day => {
  const shortDay = day.substring(0, 3).toLowerCase();
  return shortDay.charAt(0).toUpperCase() + shortDay.slice(1);
});//['Mon', 'Sat', 'Sun']

console.log(userSelected);

planning.value = daysActive(userSelected);
console.table(planning.value);

const markDayComplete = (day) => {
    console.log("all");
};
</script>
<style scope>
.planning-grid table {
    font-family: arial, sans-serif;
    border-collapse: collapse;
    width: 100%;
    margin-bottom: 25px;
}

.planning-grid table  td, th {
    border: 1px solid #dddddd;
    text-align: center;
    padding: 10px;
}

@media (max-width:500px){
    .planning-grid {
     display: flex;
     justify-content: center;
     transform: scale(0.75);
    }
}
</style>