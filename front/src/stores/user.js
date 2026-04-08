import { reactive, computed } from 'vue'
 export const user = reactive({
  fullName: '',
  email: '',
  age: null,
  sexe: '',
  height: null,
  weight: null,
  level: '',
  purpose: '',
  specificGoal: '',
  calorieGoal: null,
  trainingDays: 3,
  sessionsDays: [],
  dureeEntrainement: '60',
  timePreference: 'morning',
  exercises: [],
  programs: [],
  MaximumStrength: null,
  medicalConstraints: '',
  newsletter: false,
})

const metabolisme = computed(() => {
  const data = user
  if (!data.weight || !data.height || !data.age) return 0
  // Formule pour homme (Mifflin-St Jeor)
  const caloriesMen = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5
  // Formule pour femme
  const caloriesWomen = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161
  const base = data.sexe == 'masculin' ? caloriesMen : caloriesWomen
  const TDEE_factor = 1.2
  return base * TDEE_factor
})

//console.log(metabolisme.value)

export const loadUserFromStorage = () => {
const saved = localStorage.getItem('fitnessUser');
if (saved) {
  const parseData = JSON.parse(saved);
    Object.assign(user,parseData);
    return true; 
  }
  return false;
} 

const MET_VALUE = {
 'musculation':5.0,
 'yoga':2.5,
  'squat':5.0,
  'natation':8.0,
  'marche rapide':4.5,
  'jogging':10.0,
  'boxe':12.0,
  'bodyWeight':7.0,
  'strengh':3.1,

}

/*duree 1h
    boxe/judo:800-1000kcal
    jogging(10km/h):700-900kcal
    natation:300-400kcal
    musculation:400kcal
    marche rapide:250-500kcal
    menage/bricole:200-600kcal
    bodyWeight:400-600kcal
    musculation:400kcal
    squats:13kcal/min
    burpees:10kcal/min
    exer cardio:10mets*/

const dataCaloriesExercices = computed(() => {
  const wgh = user.weight;
  const time = parseInt(user.dureeEntrainement)||60
  const days = user.trainingDays||7;

  const kcalb =  user.exercises.map((n) =>{
    const met = MET_VALUE[n]||3.0
    const calbr = (met*3.5 * wgh /200)*time
    return Math.round(calbr)
  })

  return Array.from({length:days},(_,i) => {
    return kcalb[i]||0;
  })

})

export const personalInfor = computed(() => {
  return { ...user,calories: metabolisme.value,sessionsData:dataCaloriesExercices.value,seancesCompleted: 0,GymName:"AXE FITNESS"}
})