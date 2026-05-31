import Chart from 'chart.js/auto';
import { ref, computed,onMounted } from 'vue'
import { personalInfor } from './stores/user.js'

const darkMode = ref(false);
// Couleurs selon le thème
const textColor = darkMode.value ? '#e6e6e6' : 'rgb(102, 102, 102)';
const gridColor = darkMode.value ? '#2c3e50' : '#e6e6e6';


export function graphe(){
// Références pour les graphiques
//const statsChart = ref(null);
const pieChart = ref(null);
const weightChart = ref(null);
//let statsChartInstance = null
let pieChartInstance = null;
let weightChartInstance = null;


const monthOfYears = ['Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Juin','Juillet','Aout','Sept','Oct','Nov','Dec']
        const partOneY = monthOfYears.slice(0,6);
        const partTwoY = monthOfYears.slice(6,12);
        //console.log(partOneY,partTwoY);
        //personalInfor.value.exercises

        const monthInsc = parseInt(personalInfor.value.membersSince.split("/")[1]) - 1;//8/6/26=>6
        //console.log(monthOfYears[monthInsc]);

        const tabTrainingShedule = ['Force','Cardio','Yoga', 'HIIT'];
        const tabTrainingSheduleData = [1,1,1,1];
        const tabTrainingSheduleBgC =  ['#3498db','#2ecc71','#9b59b6','#f39c12']
        

        const tabEvolWeight = computed(() => {
          const mthIndex = monthInsc;
          const StartingWeight = personalInfor.value.weight;

            return Array.from({length:partOneY.length},(_,i)=>{
              if(i === mthIndex){
                return StartingWeight||0;
              }
              return 0;  
            })
        })

        //console.log(tabEvolWeight.value);


onMounted(()=>{
// Détruire les instances existantes
if (pieChartInstance) pieChartInstance.destroy();
if (weightChartInstance) weightChartInstance.destroy();


// Graphique circulaire
                    const pieCtx = pieChart.value.getContext('2d');
                    pieChartInstance = new Chart(pieCtx, {
                        type: 'doughnut',
                        data: {
                            labels: tabTrainingShedule,
                            datasets: [{
                                data: tabTrainingSheduleData,
                                backgroundColor: tabTrainingSheduleBgC
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: {
                                        color: textColor
                                    }
                                }
                            }
                        }
                    });


                    // Graphique de poids
                    const weightCtx = weightChart.value.getContext('2d');
                    weightChartInstance = new Chart(weightCtx, {
                        type: 'line',
                        data: {
                            labels:(new Date().getMonth() > 5)? partTwoY :partOneY,
                            datasets: [{
                                label: 'weight (kg)',
                                data: tabEvolWeight.value,
                                borderColor: '#e74c3c',
                                backgroundColor: 'rgba(231, 76, 60, 0.1)',
                                fill: true,
                                tension: 0.5
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    labels: {
                                        color: textColor
                                    }
                                }
                            },
                            scales: {
                                x: {
                                    grid: {
                                        color: gridColor
                                    },
                                    ticks: {
                                        color: textColor
                                    }
                                },
                                y: {
                                    grid: {
                                        color: gridColor
                                    },
                                    ticks: {
                                        color: textColor
                                    }
                                }
                            }
                        }
                    });

})
return {pieChart,weightChart};
}