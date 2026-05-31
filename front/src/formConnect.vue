<template>
<!---->
<div class="gym-background">
                <div class="gym-image"></div>
                <div class="gym-overlay"></div>
                <div class="gym-lights">
                    <div class="light-spot light-1"></div>
                    <div class="light-spot light-2"></div>
                    <div class="light-spot light-3"></div>
                </div>
                <div class="gym-steam"></div>
</div>

<div class="form-wrapper-body">
            <div class="form-wrapper">
                <div class="form-header">
                    <div class="header-badge">
                        <span class="badge-icon">🏋️‍♂️</span>
                        <span class="badge-text">{{nameGym}}</span>
                    </div>
                    <h1>Create your <span class="highlight">Fitness</span> Profile</h1>
                    <p>Join the athlete community</p>
                    <div class="progress-steps">
                        <div v-for="(step, idx) in steps" :key="idx" 
                             :class="['step', { active: currentStep === idx, completed: currentStep > idx }]"
                             @click="goToStep(idx)">
                            <div class="step-number">{{ idx + 1 }}</div>
                            <div class="step-label">{{ step.title }}</div>
                        </div>
                    </div>
                </div>

                <div class="slides-container">
                    <!-- Slide 1 -->
                    <div class="slide" :class="{ active: currentStep === 0 }">
                        <div class="slide-content">
                            <h2><span class="section-icon">👤</span> Personal Info</h2>
                            <div class="form-group">
                                <label>Full name <span class="required">*</span></label>
                                <input type="text" v-model="formData.fullName" placeholder="your full name" @blur="validateField('fullName')">
                                <span v-if="errors.fullName" style="color:#ff6b6b; font-size:0.75rem;">{{ errors.fullName }}</span>
                            </div>
                            <div class="form-group">
                                <label>Email <span class="required">*</span></label>
                                <input type="email" v-model="formData.email" placeholder="name@exemple.com" @blur="validateField('email')">
                                <span v-if="errors.email" style="color:#ff6b6b; font-size:0.75rem;">{{ errors.email }}</span>
                            </div>
                            <div class="form-group">
                                <label>Password <span class="required">*</span></label>
                                <input type="password" v-model="formData.password"  @blur="validateField('password')">
                                <span v-if="errors.password" style="color:#ff6b6b; font-size:0.75rem;">{{ errors.password }}</span>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Age <span class="required">*</span></label>
                                    <input type="number" v-model="formData.age" placeholder="25" @blur="validateField('age')">
                                    <span v-if="errors.age" style="color:#ff6b6b; font-size:0.75rem;">{{ errors.age }}</span>
                                </div>
                                <div class="form-group">
                                    <label>Gender <span class="required">*</span></label>
                                    <div class="gender-options">
                                        <label class="radio-label"><input type="radio" value="masculin" v-model="formData.sexe"><span class="radio-custom"></span><span class="gender-icon">♂️</span> Male</label>
                                        <label class="radio-label"><input type="radio" value="feminin" v-model="formData.sexe"><span class="radio-custom"></span><span class="gender-icon">♀️</span> Female</label>
                                        <!--<label class="radio-label"><input type="radio" value="autre" v-model="formData.sexe"><span class="radio-custom"></span><span class="gender-icon">🌈</span> Autre</label>-->
                                    </div>
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group"><label>Height (cm)</label><input type="number" v-model="formData.height" placeholder="175" required></div>
                                <div class="form-group"><label>Weight (kg)</label><input type="number" v-model="formData.weight" placeholder="70" required></div>
                            </div>
                        </div>
                    </div>

                    <!-- Slide 2 -->
                    <div class="slide" :class="{ active: currentStep === 1 }">
                        <div class="slide-content">
                            <h2><span class="section-icon">🎯</span> Level</h2>
                            <div class="form-group"><label>Level <span class="required">*</span></label>
                                <div class="level-cards">
                                    <div v-for="lvl in fitnessLevels" :key="lvl.value" :class="['level-card', { active: formData.level === lvl.value }]" @click="formData.level = lvl.value">
                                        <div class="level-icon">{{ lvl.icon }}</div><div class="level-name">{{ lvl.name }}</div><div class="level-desc">{{ lvl.description }}</div>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group"><label>Objectif principal</label>
                                <div class="goals-container">
                                    <div v-for="goal in fitnessGoals" :key="goal.value" :class="['goal-item', { selected: formData.purpose === goal.value }]" @click="toggleGoal(goal.value)">
                                        <span class="goal-icon">{{ goal.icon }}</span><span class="goal-name">{{ goal.name }}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group"><label>Specific Objective</label><textarea v-model="formData.specificGoal" rows="2" placeholder="Ex: Breaking my record, losing 5kg..."></textarea></div>
                            <div class="form-group"><label>Calorie goal (kcal/day)</label><input type="number" v-model="formData.calorieGoal" placeholder="2000" required></div>
                        </div>
                    </div>

                    <!-- Slide 3 -->
                    <div class="slide" :class="{ active: currentStep === 2 }">
                        <div class="slide-content">
                            <h2><span class="section-icon">📅</span> Training Schedule</h2>
                            <div class="form-group"><label>Days per week</label><div class="days-selector"><button v-for="n in 7" :key="n" type="button" :class="['day-btn', { active: formData.trainingDays === n }]" @click="formData.trainingDays = n">{{ n }}</button></div><div class="training-tip">💡 {{ getTrainingTip }}</div></div>
                            <div class="form-group"><label>Workout days</label><div class="week-selector"><button v-for="day in weekDays" :key="day.value" type="button" :class="['week-btn', { active: formData.sessionsDays.includes(day.value) }]" @click="toggleDay(day.value)">{{ day.name }}</button></div><div v-if="formData.sessionsDays.length !== formData.trainingDays" class="warning-tip">⚠️ {{ formData.sessionsDays.length }}/{{ formData.trainingDays }} Selected days</div></div>
                            <div class="form-row"><div class="form-group"><label>Duration per session</label><select v-model="formData.dureeEntrainement"><option value="30">30 min</option><option value="45">45 min</option><option value="60">60 min</option><option value="75">75 min</option><option value="90">90 min</option><option value="120">120 min</option></select></div><div class="form-group"><label>Time Slot</label><div class="time-buttons"><button type="button" :class="['time-btn', { active: formData.timePreference === 'morning' }]" @click="formData.timePreference = 'morning'">🌅 Morning</button><button type="button" :class="['time-btn', { active: formData.timePreference === 'afternoon' }]" @click="formData.timePreference = 'afternoon'">☀️ Afternoon</button><button type="button" :class="['time-btn', { active: formData.timePreference === 'evening' }]" @click="formData.timePreference = 'evening'">🌙 Evening</button></div></div></div>
                        </div>
                    </div>

                    <!-- Slide 4 -->
                    <div class="slide" :class="{ active: currentStep === 3 }">
                        <div class="slide-content">
                            <h2><span class="section-icon">🏋️‍♂️</span> Exercices & Programmes</h2>
                            <div class="form-group"><label>Types of Exercises</label><div class="exercises-grid"><div v-for="ex in exerciseTypes" :key="ex.value" :class="['exercise-card', { selected: formData.exercises.includes(ex.value) }]" @click="toggleExercise(ex.value)"><div class="exercise-icon">{{ ex.icon }}</div><div class="exercise-info"><div class="exercise-name">{{ ex.name }}</div><div class="exercise-desc">{{ ex.description }}</div></div><div class="exercise-check">✓</div></div></div></div>
                            <div class="form-group"><label>Preferred Programs</label><div class="programs-grid"><div v-for="prog in programsList" :key="prog.value" :class="['program-card', { selected: formData.programs.includes(prog.value) }]" @click="toggleProgram(prog.value)"><div class="program-icon">{{ prog.icon }}</div><div class="program-name">{{ prog.name }}</div></div></div></div>
                            <div class="form-group"><label>Maximum force (kg) - 1WD</label><input type="number" v-model="formData.MaximumStrength" placeholder="90" required></div>
                        </div>
                    </div>

                    <!-- Slide 5 -->
                    <div class="slide" :class="{ active: currentStep === 4 }">
                        <div class="slide-content">
                            <h2><span class="section-icon">✅</span> Validation</h2>
                            <div class="form-group"><label>Injuries / limitations</label><textarea v-model="formData.medicalConstraints" rows="2" placeholder="Douleurs, blessures..."></textarea></div>
                            <div class="form-group"><label class="checkbox-wrapper"><input type="checkbox" v-model="formData.newsletter"><span class="checkmark"></span><span>📧 Receive fitness tips</span></label></div>
                            <div class="summary-box"><h3>📋 Summary</h3>
                                <div class="summary-item"><strong>Name:</strong> {{ formData.fullName || '-' }}</div>
                                <div class="summary-item"><strong>Email:</strong> {{ formData.email || '-' }}</div>
                                <div class="summary-item"><strong>Age Size/Weight :</strong> {{ formData.age || '-' }} years / {{ formData.height || '-' }} cm / {{ formData.weight || '-' }} kg</div>
                                <div class="summary-item"><strong>Level:</strong> {{ getFitnessLevelLabel }}</div>
                                <div class="summary-item"><strong>Purpose:</strong> {{ getPurposeLabel }}</div>
                                <div class="summary-item"><strong>Planning:</strong> {{ formData.trainingDays }} Days/Week ({{ getDaysLabel }})</div>
                                <div class="summary-item"><strong>Duration:</strong> {{ formData.dureeEntrainement }} min / {{ formData.timePreference === 'morning' ? 'Morning' : formData.timePreference === 'afternoon' ? 'Afternoon' : 'Night' }}</div>
                                <div class="summary-item"><strong>Exercices:</strong> {{ getExercisesLabel || '-' }}</div>
                                <div class="summary-item"><strong>Programmes:</strong> {{ getProgramsLabel || '-' }}</div>
                                <div class="summary-item"><strong>Max strength:</strong> {{ formData.MaximumStrength || '-' }} kg</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="navigation-buttons">
                    <button class="nav-btn prev-btn" @click="prevStep" :disabled="currentStep === 0">← Prev</button>
                    <div class="step-indicator">
                        <span>{{ currentStep + 1 }} / {{ steps.length }}</span>
                        <span @click="openModal('login')" class="btnLogin">login</span>
                    </div>
                    <button v-if="currentStep < steps.length - 1" class="nav-btn next-btn" @click="nextStep">Next →</button>
                    <button v-else class="nav-btn submit-btn" @click="handleFormSubmit" :disabled="!isFormValid">💪 submit</button>
                </div>
            </div>

             <authentication
      :is-open="modalState.visible" 
      :mode="modalState.currentMode" 
      @close="modalClose"
      @success="handleAuth"
    />
        
			</div>
<!---->
</template>
<script>
import {ref,computed,watch} from 'vue';
const getStoredValue = localStorage.getItem("Type-Account-Fitness");

export const typeAccount = ref("");

export const TypeAccountProf = computed(() => {return {type:typeAccount.value,email:"",localId:"",viewAllUser:["user1","user2","user3"]}
});

watch(TypeAccountProf,(val) => {
  if(val.type !== 'user')
 localStorage.setItem('Type-Account-Fitness',JSON.stringify(val)) 
},{deep:true})
</script>
<script setup>
import { ref, reactive, computed, onMounted, defineEmits } from 'vue';
import {user,personalInfor} from './stores/user.js';
import authentication from './overlay.vue';

const nameGym = personalInfor.value.GymName;
const emit = defineEmits(['form-submitted']);

const currentStep = ref(0);
const steps = [
  { title: 'Infos' },
  { title: 'Level' },
  { title: 'Planning' },
  { title: 'Exercices' },
  { title: 'Validation' }
];

const formData = reactive({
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
  password:null
});

const errors = reactive({ fullName: '', email: '', age: '',password:'' });

// --- Listes de données (Statiques) ---
const fitnessLevels = [
  { value: 'beginner', name: 'Beginner', icon: '🌱', description: 'Just Starting Out' },
  { value: 'intermediate', name: 'Intermediate', icon: '💪', description: '2-3x/week' },
  { value: 'advanced', name: 'Advanced', icon: '🏆', description: '4-5x/semaine' },
  { value: 'athlete', name: 'Athlete', icon: '🔥', description: '6-7x/week' }
];

const fitnessGoals = [
  { value: 'weight_loss', name: 'Weight loss', icon: '⚖️' },
  { value: 'muscle_gain', name: 'Muscle gain', icon: '💪' },
  { value: 'strength', name: 'Strength', icon: '🏋️' }
];

const weekDays = [
  { value: 'monday', name: 'MON' }, { value: 'tuesday', name: 'TUE' },
  { value: 'wednesday', name: 'WED' }, { value: 'thursday', name: 'THU' },
  { value: 'friday', name: 'FRI' }, { value: 'saturday', name: 'SAT' },
  { value: 'sunday', name: 'SUN' }
];

const exerciseTypes = [
                { value: 'cardio', name: 'Cardio', icon: '🏃', description: 'Ride, Bike' },
                { value: 'strength', name: 'Weightlifting', icon: '🏋️', description: 'Haltere' },
                { value: 'crossfit', name: 'CrossFit', icon: '🔥', description: 'Intense' },
                { value: 'yoga', name: 'Yoga', icon: '🧘', description: 'Flexibility' },
                { value: 'hiit', name: 'HIIT', icon: '⚡', description: 'Fat burner effect' },
                { value: 'bodyweight', name: 'Bodyweight', icon: '💪', description: 'Bodyweight Workout' }
            ];

            const programsList = [
                { value: 'Squat', name: 'Squat', icon: '🏋️' },
                { value: 'Deadlift', name: 'Deadlift', icon: '💪' },
                { value: 'Bench Press', name: 'Bench Press', icon: '🎯' },
                { value: 'Pull-up', name: 'Pull-up', icon: '🤸' },
                { value: 'Running', name: 'Running', icon: '🏃' },
                { value: 'CrossFit', name: 'CrossFit', icon: '🔥' }
            ];

// --- Computed Properties ---
const isFormValid = computed(() => {
  return formData.fullName && formData.email && formData.age && formData.sexe &&
         formData.level && formData.sessionsDays.length === formData.trainingDays && formData.password;
});

const getFitnessLevelLabel = computed(() => {
  const lvl = fitnessLevels.find(l => l.value === formData.level);
  return lvl ? lvl.name : 'No specifique';
});

const getPurposeLabel = computed(() => {
  const p = fitnessGoals.find(g => g.value === formData.purpose);
  return p ? p.name : 'No specifique';
});



const getTrainingTip = computed(() => {
                const days = formData.trainingDays;
                if (days <= 2) return 'Perfect for getting started, stay consistent!';
                if (days <= 4) return 'Ideal pace to progress!';
                if (days <= 6) return 'Intense! Don\'t forget the recovery';
                return 'Beware of overtraining';
            });



            const getDaysLabel = computed(() => {
                if (!formData.sessionsDays.length) return 'No specifique';
                return formData.sessionsDays.map(d => {
                    const day = weekDays.find(w => w.value === d);
                    return day ? day.name : d;
                }).join(', ');
            });


            const getExercisesLabel = computed(() => {
                if (!formData.exercises.length) return '';
                return formData.exercises.map(e => {
                    const ex = exerciseTypes.find(x => x.value === e);
                    return ex ? ex.name : e;
                }).join(', ');
            });

            const getProgramsLabel = computed(() => {
                if (!formData.programs.length) return '';
                return formData.programs.join(', ');
            });


// --- Méthodes ---
const validateField = (field) => {
  if (field === 'fullName') {
    errors.fullName = !formData.fullName.trim() ? 'Name require' : (formData.fullName.length < 2 ? 'Too short name!' : '');
  }
  if (field === 'email') {
    const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    errors.email = !formData.email ? 'Email require' : (!re.test(formData.email) ? 'Invalid Email' : '');
  }
  if (field === 'age') {
    errors.age = !formData.age ? 'Age require' : (formData.age < 12 ? 'Minimum age : 12' : '');
  }

  if (field === 'password') {
    errors.password = !formData.password ? 'Password require' :(formData.password.length < 8 ? 'the length of the supper password must be 8' : '');
  }

};

const validateStep = (step) => {
  if (step === 0) {
    validateField('fullName'); validateField('email'); validateField('age');
    validateField('password');
    return !errors.fullName && !errors.email && !errors.age && formData.sexe && !errors.password;
  }
  if (step === 1) return formData.level !== '';
  if (step === 2) return formData.sessionsDays.length === formData.trainingDays;
  return true;
};

const nextStep = () => {
  if (validateStep(currentStep.value)) {
    if (currentStep.value < steps.length - 1) currentStep.value++;
  } else {
    alert('⚠️ Please fill Mandatory Fields.');
  }
};

const prevStep = () => { if (currentStep.value > 0) currentStep.value--; };

const goToStep = (step) => {
  if (step < currentStep.value) currentStep.value = step;
  else if (validateStep(currentStep.value)) currentStep.value = step;
};

const toggleGoal = (goal) => {
                if (formData.purpose === goal) formData.purpose = '';
                else formData.purpose = goal;
    };

    const toggleDay = (day) => {
                const idx = formData.sessionsDays.indexOf(day);
                if (idx !== -1) formData.sessionsDays.splice(idx, 1);
                else if (formData.sessionsDays.length < formData.trainingDays) {
                    formData.sessionsDays.push(day);
                    const order = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
                    formData.sessionsDays.sort((a,b) => order.indexOf(a) - order.indexOf(b));
                } else {
                    alert(`⚠️ You have already selected ${formData.trainingDays} days`);
                }
            };

            const toggleExercise = (ex) => {
                const idx = formData.exercises.indexOf(ex);
                if (idx !== -1) formData.exercises.splice(idx, 1);
                else formData.exercises.push(ex);
            };

            const toggleProgram = (prog) => {
                const idx = formData.programs.indexOf(prog);
                if (idx !== -1) formData.programs.splice(idx, 1);
                else formData.programs.push(prog);
            };



const modalState = reactive({
  visible: false,
  currentMode: 'login', //'login', 'signup', ou 'modify'
});

const openModal = (mode) => {
  modalState.currentMode = mode;
  modalState.visible = true;
};

const handleAuth = async (formData) => {
  const { email,password } = formData;
  //console.log(formData);

  if (!email || !password) {
    alert("Please fill out all blanks.");
    return;
  }

  try {
    const endpoint = modalState.currentMode === 'login' ? '/api/signIn' : '/api/modify';
    
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' ,
      'Accept': 'application/json'
      },
      body: JSON.stringify({ 
        email: email,
        password: password
      })
    });
    //console.log(resp);

    if (resp.ok) {
      const data = await resp.json();
      console.log("Auth Success:", data);

      const welcomeMsg = modalState.currentMode === 'login' 
        ? `\t\t${data.message}\nWelcome back, ${data.profil.fullName}!` 
        : `Welcome ${data.profil.fullName}!`;

      alert(welcomeMsg);
      
      localStorage.setItem('fitnessUser', JSON.stringify(data.profil));
      emit('form-submitted', data.profil);
      Object.assign(user,data.profil);

      modalState.visible = false;
      typeAccount.value = data.account;
      TypeAccountProf.value.email= data.email
      TypeAccountProf.value.localId = data.localId 

      //console.log(typeAccount.value);  
    } else {
      const errorData = await resp.json();
      alert(`Check your credentials \n Error:${errorData.error}`);
      console.error(errorData);
    }

  } catch (error) {
    console.error(`System error : ${error.message}`);
    alert("The server could not be contacted");
  }
};

const modalClose = () => {
    modalState.visible = false;
}


const handleFormSubmit = async() => {
    if (!isFormValid.value) return;
  try{
    //if (!isFormValid.value) return;
  const userObject = { ...formData, id: Date.now(), membersSince: new Date().toLocaleDateString('fr-FR') };
  //console.log(userObject);

    const resp = await fetch('/api/signUp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userObject)
            });

            if (resp.ok) {
                const data = await resp.json();
                console.log(data);
                alert(`✅ Welcome ${userObject.fullName} !`);
                localStorage.setItem('fitnessUser', JSON.stringify(userObject));
                emit('form-submitted', userObject);
                Object.assign(user,userObject);
            } else {
                alert("Registration failed. Please try again.");
            }
    }catch(e){
    console.error(`Error sign Up:${e.message}`)
    alert(`Error sign Up:${e.message}`);
  }

};

onMounted(() => {
  const saved = localStorage.getItem('fitnessUser');
  if (saved) {
    try { Object.assign(formData, JSON.parse(saved)); 
    } catch(e) {
     console.error("Storage Error", e); 
    }
  }
});
</script>
<style scope>
/* ========== BACKGROUND SALLE DE SPORT ========== */
        .gym-background {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            overflow: hidden;
        }

        .gym-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            filter: brightness(0.6);
            transform: scale(1.05);
            animation: slowZoom 20s ease-in-out infinite alternate;
        }

        @keyframes slowZoom {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
        }

        .gym-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, 
                rgba(0, 0, 0, 0.85) 0%,
                rgba(0, 0, 0, 0.7) 50%,
                rgba(0, 0, 0, 0.85) 100%);
        }

        .gym-lights {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
        }

        .light-spot {
            position: absolute;
            background: radial-gradient(circle, rgba(255,215,0,0.12) 0%, transparent 70%);
            border-radius: 50%;
            animation: lightPulse 5s ease-in-out infinite;
        }

        .light-1 { top: 15%; left: 5%; width: 350px; height: 350px; animation-delay: 0s; }
        .light-2 { bottom: 25%; right: 10%; width: 400px; height: 400px; animation-delay: 2s; }
        .light-3 { top: 45%; left: 40%; width: 450px; height: 450px; animation-delay: 1s; }

        @keyframes lightPulse {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.08); }
        }

        .gym-steam {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(ellipse at bottom, rgba(255,255,255,0.04) 0%, transparent 70%);
            pointer-events: none;
            animation: steamMove 10s ease-in-out infinite;
        }

        @keyframes steamMove {
            0%, 100% { opacity: 0.3; transform: translateY(0); }
            50% { opacity: 0.6; transform: translateY(-15px); }
        }

        /* ========== FORM WRAPPER ========== */
		.form-wrapper-body {
    display: grid;
    justify-content: center; 
    align-content: center;   
    /*min-height: 100vh;*/
    }
		
        .form-wrapper {
            min-width: 400px;
            background: rgb(18 18 25 / 54%);
            backdrop-filter: blur(12px);
            border-radius: 32px;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
            overflow: hidden;
            border: 1px solid rgba(255, 215, 0, 0.25);
            transition: all 0.3s ease;
            font-family: 'Segoe UI', 'Poppins', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
        }

        /* ========== HEADER ========== */
        .form-header {
            background: linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.95));
            padding: 15px;
            text-align: center;
            border-bottom: 2px solid rgba(255, 215, 0, 0.35);
        }

        .header-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: linear-gradient(135deg, #ffd700, #ffb347);
            padding: 8px 22px;
            border-radius: 60px;
            margin-bottom: 15px;
        }

        .badge-icon { font-size: 1.3em; }
        .badge-text { font-weight: bold; color: #000; letter-spacing: 1.5px; }

        .form-header h1 {
            font-size: 2rem;
            margin: 0 0 8px;
            color: white;
            letter-spacing: -0.3px;
        }

        .highlight {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .form-header p {
            color: rgba(255,255,255,0.8);
            font-size: 1rem;
        }

        /* Progress Steps */
        .progress-steps {
            display: flex;
            justify-content: space-between;
            margin-top: 20px;
            /*padding: 0 10px;*/
        }

        .step {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            position: relative;
        }

        .step:not(:last-child)::after {
            content: '';
            position: absolute;
            top: 18px;
            left: 55%;
            width: 90%;
            height: 2px;
            background: rgba(255,255,255,0.2);
            z-index: 0;
        }

        .step.completed:not(:last-child)::after { background: #ffd700; }

        .step-number {
            width: 36px;
            height: 36px;
            background: rgba(255,255,255,0.15);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            position: relative;
            z-index: 1;
            transition: all 0.3s;
            font-size: 0.9rem;
        }

        .step.active .step-number {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            color: #000;
            transform: scale(1.1);
            box-shadow: 0 0 12px rgba(255,215,0,0.5);
        }

        .step.completed .step-number {
            background: #ffd700;
            color: #000;
        }

        .step-label {
            font-size: 0.7rem;
            margin-top: 8px;
            color: rgba(255,255,255,0.55);
            font-weight: 500;
        }

        .step.active .step-label {
            color: #ffd700;
            font-weight: bold;
        }

        /* Slides Container */
        .slides-container {
    position: relative;
    max-height: 50vh;
    overflow-y: overlay;
    scrollbar-gutter: stable both-edges;
        }

        .slide {
            display: none;
            animation: fadeSlide 0.4s ease forwards;
        }

        .slide.active {
            display: block;
        }

        @keyframes fadeSlide {
            from {
                opacity: 0;
                transform: translateX(20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .slide-content {
            padding: 15px;
        }

        .slide-content h2 {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 1.55rem;
            color: #ffd700;
            margin-bottom: 28px;
            font-weight: 600;
            letter-spacing: -0.2px;
        }

        .section-icon { font-size: 1.6rem; }

        /* Form Elements */
        .form-group {
            margin-bottom: 24px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: rgba(255,255,255,0.9);
            font-weight: 500;
            font-size: 0.9rem;
        }

        .required {
            color: #ff6b6b;
            margin-left: 4px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 12px 16px;
            background: rgba(10, 10, 15, 0.7);
            border: 1.5px solid rgba(255,255,255,0.12);
            border-radius: 16px;
            color: white;
            font-size: 0.95rem;
            transition: all 0.25s;
			resize: none;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #ffd700;
            background: rgba(0, 0, 0, 0.75);
            box-shadow: 0 0 0 3px rgba(255,215,0,0.1);
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
			align-items: center;
        }

        /* Gender & Radio */
        .gender-options {
          display: flex;
    gap: 18px;
    flex-wrap: wrap;
    justify-content: center;
        }

        .radio-label {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            padding: 10px;
            background: rgba(255,255,255,0.05);
            border-radius: 40px;
            transition: all 0.2s;
            border: 1px solid rgba(255,255,255,0.1);
        }

        .radio-label:hover {
            background: rgba(255,215,0,0.15);
            border-color: rgba(255,215,0,0.4);
        }

        .radio-custom {
            width: 18px;
            height: 18px;
            border: 2px solid #ffd700;
            border-radius: 50%;
            position: relative;
        }

        input[type="radio"] { display: none; }

        input[type="radio"]:checked + .radio-custom::after {
            content: '';
            width: 9px;
            height: 9px;
            background: #ffd700;
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        .gender-icon { font-size: 1.1rem; }

        /* Level Cards */
        .level-cards {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
            margin-top: 6px;
        }

        .level-card {
            background: rgba(0,0,0,0.45);
            padding: 16px 8px;
            border-radius: 20px;
            text-align: center;
            cursor: pointer;
            transition: all 0.25s;
            border: 1px solid rgba(255,255,255,0.08);
        }

        .level-card:hover {
            transform: translateY(-4px);
            background: rgba(0,0,0,0.6);
            border-color: rgba(255,215,0,0.3);
        }

        .level-card.active {
            background: linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,180,70,0.15));
            border-color: #ffd700;
        }

        .level-icon { font-size: 2rem; display: block; margin-bottom: 8px; }
        .level-name { font-weight: bold; color: white; font-size: 0.9rem; }
        .level-desc { font-size: 0.7rem; color: rgba(255,255,255,0.6); margin-top: 5px; }

        /* Goals */
        .goals-container {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }

        .goal-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 20px;
            background: rgba(0,0,0,0.4);
            border-radius: 40px;
            cursor: pointer;
            transition: all 0.2s;
            border: 1px solid rgba(255,255,255,0.1);
        }

        .goal-item:hover {
            background: rgba(255,215,0,0.2);
            transform: scale(1.02);
        }

        .goal-item.selected {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            border-color: transparent;
        }

        .goal-item.selected .goal-name { color: #000; }
        .goal-icon { font-size: 1rem; }
        .goal-name { color: white; font-size: 0.85rem; }

        /* Days Selector */
        .days-selector {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 10px;
			justify-content: center;
        }

        .day-btn {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: rgba(0,0,0,0.45);
            border: 1px solid rgba(255,255,255,0.15);
            color: white;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
        }

        .day-btn.active {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            color: #000;
            border-color: transparent;
            transform: scale(1.05);
        }

        .training-tip {
            font-size: 0.75rem;
            color: #ffd700;
            margin-top: 6px;
            background: rgba(0,0,0,0.3);
            display: inline-block;
            padding: 5px 14px;
            border-radius: 40px;
        }

        .warning-tip {
            font-size: 0.7rem;
            color: #ffaa66;
            margin-top: 8px;
        }

        /* Week Selector */
        .week-selector {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
			justify-content: center;
        }

        .week-btn {
            flex: 1;
            padding: 10px 6px;
            background: rgba(0,0,0,0.4);
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 30px;
            color: white;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.8rem;
        }

        .week-btn.active {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            color: #000;
            border-color: transparent;
        }

        /* Time Buttons */
        .time-buttons {
            display: flex;
            gap: 12px;
        }

        .time-btn {
            flex: 1;
            padding: 10px;
            background: rgba(0,0,0,0.4);
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 40px;
            color: white;
            cursor: pointer;
            transition: all 0.2s;
        }

        .time-btn.active {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            color: #000;
            border-color: transparent;
        }

        /* Exercises Grid */
        .exercises-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
        }

        .exercises-grid .exercise-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            background: rgba(0,0,0,0.4);
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.2s;
            border: 1px solid rgba(255,255,255,0.08);
        }

        .exercises-grid .exercise-card.selected {
            background: linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,180,70,0.15));
            border-color: #ffd700;
        }

        .exercises-grid .exercise-card.selected .exercise-check { opacity: 1; }
        .exercises-grid .exercise-icon { font-size: 1.8rem; }
        .exercises-grid .exercise-info { flex: 1; }
        .exercises-grid .exercise-name { font-weight: bold; color: white; margin-bottom: 3px; }
        .exercises-grid .exercise-desc { font-size: 0.7rem; color: rgba(255,255,255,0.6); }
        .exercises-grid .exercise-check { font-size: 1.2rem; color: #ffd700; opacity: 0; transition: 0.2s; }
        /* Programs Grid */
        .programs-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
        }

        .program-card {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 12px;
            background: rgba(0,0,0,0.4);
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.2s;
            border: 1px solid rgba(255,255,255,0.08);
        }

        .program-card.selected {
            background: linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,180,70,0.15));
            border-color: #ffd700;
        }

        .program-icon { font-size: 1.2rem; }
        .program-name { color: white; font-size: 0.8rem; }

        /* Summary Box */
        .summary-box {
            background: rgba(0,0,0,0.5);
            border-radius: 24px;
            padding: 20px;
            margin-top: 20px;
            border: 1px solid rgba(255,215,0,0.2);
        }

        .summary-box h3 {
            color: #ffd700;
            margin-bottom: 15px;
            font-size: 1.1rem;
        }

        .summary-item {
            padding: 8px 0;
            border-bottom: 1px solid rgba(255,255,255,0.08);
            color: rgba(255,255,255,0.9);
            font-size: 0.85rem;
        }

        .summary-item strong {
            color: #ffd700;
            min-width: 120px;
            display: inline-block;
        }

        .checkbox-wrapper {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
        }

        .checkbox-wrapper input { display: none; }

        .checkmark {
            width: 20px;
            height: 20px;
            background: rgba(0,0,0,0.5);
            border: 1px solid rgba(255,255,255,0.3);
            border-radius: 6px;
            position: relative;
        }

        .checkbox-wrapper input:checked + .checkmark::after {
            content: '✓';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #ffd700;
            font-size: 13px;
        }

        /* Navigation Buttons */
        .navigation-buttons {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            border-top: 1px solid rgba(255,255,255,0.08);
        }

        .nav-btn {
            padding: 12px;
            border-radius: 60px;
            border: none;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.25s;
            font-size: 0.9rem;
        }

        .prev-btn {
            background: rgba(255,255,255,0.08);
            color: white;
        }

        .prev-btn:hover:not(:disabled) {
            background: rgba(255,215,0,0.2);
            transform: translateX(-3px);
        }

        .next-btn {
            background: rgba(255,215,0,0.2);
            color: white;
        }

        .next-btn:hover:not(:disabled) {
            background: rgba(255,215,0,0.4);
            transform: translateX(3px);
        }

        .submit-btn {
            background: linear-gradient(135deg, #ffd700, #ffb347);
            color: #000;
        }

        .submit-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(255,215,0,0.35);
        }

        .nav-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        .step-indicator {
            color: rgba(255, 255, 255, 0.6);
    font-size: 0.85rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
        }

        .step-indicator .btnLogin{
            border: 1px solid darkslategray;
    padding: 2px 4px;
    font-size: 1.2rem;
    text-transform: uppercase;
    border-radius: 4px;
    cursor: pointer;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #1a1a2a; border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: #ffd700; border-radius: 10px; }

        /* Responsive */
        @media (max-width: 780px) {
            .form-wrapper { margin: 16px; border-radius: 24px; }
            .slide-content { padding: 20px; }
            .form-header { padding: 20px; }
            .form-header h1 { font-size: 1.5rem; }
            .progress-steps { display: none; }
            .level-cards { grid-template-columns: repeat(2, 1fr); }
            .exercises-grid { grid-template-columns: 1fr; }
            .programs-grid { grid-template-columns: repeat(2, 1fr); }
            .form-row { grid-template-columns: 1fr; gap: 12px; }
            .navigation-buttons { padding:15px; flex-wrap: wrap; gap: 12px; }
            .nav-btn { padding: 8px 20px; }
            .step-indicator { order: -1; width: 100%; text-align: center; margin-bottom: 6px; }
        }

        @media (max-width: 550px) {
            .week-selector { gap: 6px; }
            .week-btn { font-size: 0.7rem; padding: 8px 4px; }
            .day-btn { width: 42px; height: 42px; }
            .summary-item strong { display: block; margin-bottom: 4px; }
        }       
</style>