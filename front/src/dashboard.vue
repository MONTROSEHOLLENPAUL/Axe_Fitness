<template>
  <div class="dashboard-grid">
    <!-- Timer Card -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-stopwatch"></i> Exercise timer</h3>
      </div>
      <div class="timer-container">
        <div class="timer-display">{{ formattedTime }}</div>
        <div class="timer-presets">
          <div class="timer-preset" @click="setTimer(0, 30, 0)">30mn</div>
          <div class="timer-preset" @click="setTimer(0, 50, 0)">50min</div>
          <div class="timer-preset" @click="setTimer(1, 0, 0)">1h</div>
          <div class="timer-preset" @click="setTimer(1, 30, 0)">1h30mn</div>
          <div class="timer-preset" @click="setTimer(2, 0, 0)">2h</div>
        </div>
        <div class="timer-controls">
          <button @click="startTimer" class="timer-btn start">
            <i class="fas fa-play"></i> Getting Started
          </button>
          <button @click="pauseTimer" class="timer-btn pause">
            <i class="fas fa-pause"></i> Break
          </button>
          <button @click="resetTimer" class="timer-btn reset">
            <i class="fas fa-redo"></i> Reset
          </button>
        </div>
      </div>
    </div>

    <!-- Progress Card -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-chart-line"></i> Follow up on progress</h3>
        <span class="card-subtitle">This Week</span>
      </div>
      <div class="progress-item">
        <div class="progress-label">
          <span>Completed Sessions</span>
          <span>{{ workoutStats.completed }}/{{ workoutStats.total }}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: workoutStats.percentage + '%' }"></div>
        </div>
      </div>
      <div class="progress-item">
        <div class="progress-label">
          <span>Calories Goal</span>
          <span>{{ caloriesBurned }}/{{ calorieGoal }}</span>
        </div>
        <div class="progress-bar">
          <div
            class="progress-fill"
            :style="{ width: (caloriesBurned / calorieGoal) * 100 + '%' }"
          ></div>
        </div>
      </div>
      <div class="progress-item">
        <div class="progress-label">
          <span>Maximum Strength</span>
          <span>{{ strengthProgress }}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: strengthProgress + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- Statistics Chart -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-chart-bar"></i> Statistics</h3>
      </div>
      <div class="chart-container">
        <canvas ref="statsChart"></canvas>
      </div>
    </div>

    <!-- Coach Suggestions -->
    <!--<div class="card">
                                <div class="card-header">
                                    <h3 class="card-title"><i class="fas fa-comment-medical"></i> Suggestions du coach</h3>
                                </div>
                                <div class="suggestion">
                                    <div class="suggestion-header">
                                        <span class="suggestion-type">{{ suggestion.type }}</span>
                                        <i class="fas fa-lightbulb"></i>
                                    </div>
                                    <p>{{ suggestion.message }}</p>
                                </div>
                            </div>-->

    <!-- Workout Log -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-history"></i> Exercise log</h3>
      </div>
      <div class="workout-log">
        <div class="log-entry">
          <div>
            <div class="log-date">Today</div>
            <div class="log-exercises">6 exercices</div>
          </div>
          <div class="log-calories">450 cal</div>
        </div>
      </div>
    </div>

    <!-- Calculator -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-calculator"></i> BMI Calculator</h3>
      </div>
      <div class="calculator">
        <input type="number" v-model="weight" placeholder="Weight (kg)" min="30" max="200" />
        <input type="number" v-model="height" placeholder="Height (cm)" min="100" max="250" />
        <button @click="calculateBMI">Calculate BMI</button>
        <div v-if="bmiResult" class="result">
          Your BMI: {{ bmiResult.bmi }} ({{ bmiResult.category }})
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed,onMounted } from 'vue'
import { personalInfor } from './stores/user.js'
import Chart from 'chart.js/auto';
//timer variable
const timerRunning = ref(false)
const timerSeconds = ref(0)
const timerInterval = ref(null)

// Références pour les graphiques
const statsChart = ref(null)
let statsChartInstance = null

const darkMode = ref(false)

//timer exercices
const formattedTime = computed(() => {
  const hour = Math.floor(timerSeconds.value / 3600)
  const minutes = Math.floor((timerSeconds.value % 3600) / 60)
  const seconds = timerSeconds.value % 60
  return `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

const setTimer = (hours, min, seconds) => {
  resetTimer()
  timerSeconds.value = hours * 3600 + min * 60 + seconds
}

const startTimer = () => {
  if (!timerRunning.value) {
    timerRunning.value = true
    timerInterval.value = setInterval(() => {
      if (timerSeconds.value <= 0) {
        clearInterval(timerInterval.value)
        timerRunning.value = false
        timerSeconds.value = 0
      } else {
        timerSeconds.value--
      }
    }, 1000)
  }
}

const pauseTimer = () => {
  timerRunning.value = false
  clearInterval(timerInterval.value)
}

const resetTimer = () => {
  timerRunning.value = false
  clearInterval(timerInterval.value)
  timerSeconds.value = 0
}

//Progress bar
const caloriesBurned = ref(personalInfor.value.calories)
const calorieGoal = ref(personalInfor.value.calorieGoal)
const strengthProgress = ref(personalInfor.value.MaximumStrength)
const workoutStats = ref({
  completed: personalInfor.value.seancesCompleted,
  total: personalInfor.value.trainingDays,
  percentage: (personalInfor.value.seancesCompleted * 100) / 5,
})

const weight = ref(personalInfor.value.weight)
const height = ref(personalInfor.value.height)
const bmiResult = ref(null)

//==============imc calculate
/*imc categorie
                                    moins de 16.5:denutrition ou anorexie
                                    16.5 a 18.5:maigreur
                                    18.5 a 24.9:corpulence normale
                                    25 a 30:surpoids
                                    30 a 35:obesite moderee
                                    35 a 40:obesite severe
                                    plus de 40:obesite morbide ou massive
                                    */

const bmiCategories = ref([
  { categorie: 'sous-alimentation', from: 8, to: 16.5 },
  { categorie: 'maigreur', from: 16.5, to: 18.5 },
  { categorie: 'corpulence normale', from: 18.5, to: 24.9 },
  { categorie: 'surpoids', from: 25, to: 30 },
  { categorie: 'obesite moderee', from: 30, to: 35 },
  { categorie: 'obesite severe', from: 35, to: 40 },
  { categorie: 'obesite morbide ou massive', from: 40, to: Infinity },
])

//calculate IMC(indice de masse corporelle)
const calculateBMI = () => {
  //imc = poids(kg)/taille(m) ^ 2
  const heightInMeters = height.value / 100
  const imc = weight.value / (heightInMeters * heightInMeters)
  let categories = ''

  for (let j = 0; j < bmiCategories.value.length; j++) {
    let item = bmiCategories.value[j]
    if (imc.toFixed(1) >= item.from && imc.toFixed(1) < item.to) {
      categories = item.categorie
      break
    }
    //console.log(`[${item.to}-${item.from}]:${item.categorie}`);
  }

  //console.log(`height:${heightInMeters}m,\nIMC:${imc}\ncategory:${categories}`)

  bmiResult.value = {
    bmi: imc.toFixed(2),
    category: imc ? categories : 'indetermine',
  }
}

//statistic
// Couleurs selon le thème
const textColor = darkMode.value ? '#e6e6e6' : '#666'
const gridColor = darkMode.value ? '#2c3e50' : '#e6e6e6'


onMounted(()=>{
// Graphique de statistiques
// Détruire les instances existantes
if (statsChartInstance) statsChartInstance.destroy()

const statsCtx = statsChart.value.getContext('2d');
statsChartInstance = new Chart(statsCtx,{
  type: 'line',
  data: {
    labels:personalInfor.value.sessionsDays,
    datasets: [
      {
        label: 'Calories burned',
        data: personalInfor.value.sessionsData,
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.1)',
        fill: true,
        tension: 0.5,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: textColor,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: gridColor,
        },
        ticks: {
          color: textColor,
        },
      },
      y: {
        grid: {
          color: gridColor,
        },
        ticks: {
          color: textColor,
        },
      },
    },
  },
})

})
</script>
<style scope>
.content-area .card .timer-container {
        text-align: center;
        padding: 20px;
        background: linear-gradient(135deg, var(--primary-color), #3498db);
        color: white;
        border-radius: var(--border-radius);
        margin-bottom: 20px;
      }

      .content-area .card .timer-display {
        font-size: 3rem;
        font-weight: bold;
        margin: 20px 0;
        font-family: monospace;
        letter-spacing: 2px;
      }

      .content-area .card .timer-presets {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-bottom: 20px;
      }

      .content-area .card .timer-presets .timer-preset {
        padding: 8px 15px;
        background-color: rgba(255, 255, 255, 0.2);
        border-radius: 20px;
        cursor: pointer;
        transition: background-color 0.3s;
      }

      .content-area .card .timer-controls {
        display: flex;
        justify-content: center;
        gap: 10px;
      }

      .content-area .card .timer-btn {
        padding: 10px 20px;
        border: none;
        border-radius: 50px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .content-area .card .timer-btn.start {
        background-color: var(--success-color);
        color: white;
      }

      .content-area .card .timer-btn.pause {
        background-color: var(--warning-color);
        color: white;
      }

      .content-area .card .timer-btn.reset {
        background-color: var(--accent-color);
        color: white;
      }

       /* Progress */
       .content-area .card .progress-item{
            margin-bottom: 20px;
        }

       .content-area .card .progress-label {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }

       .content-area .card .progress-bar {
            height: 10px;
            background-color: var(--light-color);
            border-radius: 5px;
            overflow: hidden;
        }

        .content-area .card .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--secondary-color), #2ecc71);
            border-radius: 5px;
            transition: width 0.5s ease;
            position: relative;
            overflow: hidden;
        }

        /* Progress */
        .progress-item {
            margin-bottom: 20px;
        }

        .progress-label {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }

        .progress-bar {
            height: 10px;
            background-color: var(--light-color);
            border-radius: 5px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--secondary-color), #2ecc71);
            border-radius: 5px;
            transition: width 0.5s ease;
            position: relative;
            overflow: hidden;
        }

        .progress-fill::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            background-image: linear-gradient(
                -45deg, 
                rgba(255, 255, 255, 0.2) 25%, 
                transparent 25%, 
                transparent 50%, 
                rgba(255, 255, 255, 0.2) 50%, 
                rgba(255, 255, 255, 0.2) 75%, 
                transparent 75%, 
                transparent
            );
            z-index: 1;
            background-size: 50px 50px;
            animation: move 2s linear infinite;
            border-radius: 5px;
        }

         @keyframes move {
            0% {
                background-position: 0 0;
            }
            100% {
                background-position: 50px 50px;
            }
        }

        /* Workout Log */
        .workout-log {
            max-height: 400px;
            overflow-y: auto;
        }

        .log-entry {
            padding: 15px;
            background-color: #f8f9fa;
            border-radius: var(--border-radius);
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .log-date {
            font-weight: bold;
            color: var(--secondary-color);
        }

        .log-exercises {
            color: #666;
        }

        /* Calculator */
        .calculator {
            display: grid;
            gap: 15px;
            margin-top: 20px;
        }

        .calculator input {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: var(--border-radius);
            font-size: 1rem;
        }

        .calculator button {
            padding: 12px;
            background-color: var(--secondary-color);
            color: white;
            border: none;
            border-radius: var(--border-radius);
            cursor: pointer;
            font-weight: bold;
            transition: background-color 0.3s;
        }

        .calculator button:hover {
            background-color: #2980b9;
        }

        .result {
            padding: 15px;
            background-color: #e8f4fc;
            border-radius: var(--border-radius);
            margin-top: 15px;
            text-align: center;
            font-weight: bold;
        }
</style>
