<template>
<div v-if="!isSubmitted" id="formLoginOrSignIn" >
    <FitnessForm @form-submitted="onFormSuccess"/>
</div>

  <div v-else class="AppBody">
    <div class="sidebar-nav" :class="{collapsed: isSidebarCollapsed}">
      <div class="sidebar-header">
        <div class="logo" v-for="app in App" :key="app.id">
          <i :class="app.icon"></i>
          <h2 :id="app.id">{{ app.name }}</h2>
          <!---->
          <div class="mobile-menu-toggle ms-4">
          <!-- From Uiverse.io by ahmedyasserdev -->
          <input id="burger-checkbox" type="checkbox" @click="toggleMobileMenu"/>
          <label class="burger" for="burger-checkbox">
            <span></span>
            <span></span>
            <span></span>
          </label>
        </div>
          <!---->
        </div>
        <div class="profileUser" v-for="user in userInfo" :key="user.id">
          <div class="profile-pic">
            <img
              :src="user.pic"
              alt="Profile Picture"
              class="profile-pic"
              style="width: 50px; height: 50px; border-radius: 50%"
            />
          </div>
          <div class="">
            <span :id="user.id"> {{ user.name.toUpperCase() }} </span>
          </div>
        </div>
      </div>

      <ul class="nav-menu">
        <li v-for="item in navItems" :key="item.id" class="nav-item" :class="{active: activeNav === item.id}" @click="setActiveNav(item.id)">
          <span :id="item.label">
            <i :class="item.icon"></i><b class="title">{{ item.label }}</b>
          </span>
        </li>
      </ul>
    </div>
    <div class="content">
      <header class="top-header">
        <div class="mobile-menu-toggle">
          <!-- From Uiverse.io by ahmedyasserdev -->
          <input id="burger-checkbox" type="checkbox" @click="toggleMobileMenu"/>
          <label class="burger" for="burger-checkbox">
            <span></span>
            <span></span>
            <span></span>
          </label>
        </div>

        <div class="header-title">
          <h1>{{ activeNavTitle }}</h1>
        </div>

        <div class="header-actions">
          <div class="theme-toggle">
            <!-- From Uiverse.io by andrew-demchenk0 -->
            <label class="switch">
              <span class="sun"
                ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g fill="#ffd43b">
                    <circle r="5" cy="12" cx="12"></circle>
                    <path
                      d="m21 13h-1a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2zm-17 0h-1a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2zm13.66-5.66a1 1 0 0 1 -.66-.29 1 1 0 0 1 0-1.41l.71-.71a1 1 0 1 1 1.41 1.41l-.71.71a1 1 0 0 1 -.75.29zm-12.02 12.02a1 1 0 0 1 -.71-.29 1 1 0 0 1 0-1.41l.71-.66a1 1 0 0 1 1.41 1.41l-.71.71a1 1 0 0 1 -.7.24zm6.36-14.36a1 1 0 0 1 -1-1v-1a1 1 0 0 1 2 0v1a1 1 0 0 1 -1 1zm0 17a1 1 0 0 1 -1-1v-1a1 1 0 0 1 2 0v1a1 1 0 0 1 -1 1zm-5.66-14.66a1 1 0 0 1 -.7-.29l-.71-.71a1 1 0 0 1 1.41-1.41l.71.71a1 1 0 0 1 0 1.41 1 1 0 0 1 -.71.29zm12.02 12.02a1 1 0 0 1 -.7-.29l-.66-.71a1 1 0 0 1 1.36-1.36l.71.71a1 1 0 0 1 0 1.41 1 1 0 0 1 -.71.24z"
                    ></path>
                  </g></svg
              ></span>
              <span class="moon"
                ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                  <path
                    d="m223.5 32c-123.5 0-223.5 100.3-223.5 224s100 224 223.5 224c60.6 0 115.5-24.2 155.8-63.4 5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6-96.9 0-175.5-78.8-175.5-176 0-65.8 36-123.1 89.3-153.3 6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"
                  ></path></svg
              ></span>
              <input type="checkbox" class="input" v-model="darkMode" @change="toggleTheme"/>
              <span class="slider"></span>
            </label>
          </div>

          <!-- Notifications -->
          <div class="notification-container" style="position: relative">
            <div class="notification-bell" @click="toggleNotifications">
              <i class="fas fa-bell"></i>
              <span v-if="unreadNotificationsCount > 0" class="notification-badge">{{
                unreadNotificationsCount
              }}</span>
            </div>

            <div class="notification-dropdown" :class="{active: showNotifications}">
              <div class="notification-header">
                  <h3>Notifications</h3>
                  <button @click="markAllAsRead" class="btn btn-primary">Mark all as read</button>
              </div>

              <div v-for="notification in notifications" :key="notification.id" 
                                 class="notification-item" :class="{unread: !notification.read}"
                                 @click="markAsRead(notification.id)">
                                <div class="notification-header">
                                    <strong>{{ notification.title }}</strong>
                                    <span class="notification-time">hi</span>
                                </div>
                          <p>{{ notification.message }}</p>
                 </div>
                <div v-if="notifications.length === 0" style="padding: 20px; text-align: center;">
                                Aucune notification
                </div>

            </div>

          </div>
        </div>
      </header>

      <div class="content-area">
        <!--section Dashboard -->
        <div v-if="activeNav === 'dashboard'" class="dashboard">
          <dashboard/>
        </div>

        <!--section Programmes -->
        <div v-if="activeNav === 'programs'" class="programmes">
          <programs />
        </div>

        <!--section Exercices -->
        <div v-if="activeNav === 'exercices'" class="exercices">
          <exercices />
        </div>

        <!--section Planning -->
        <div v-if="activeNav === 'planning'" class="planning">
          <planning />
        </div>

        <!--section Statistiques -->
        <div v-if="activeNav === 'statistics'" class="statistiques">
          <statistics />
        </div>

        <!--section IA chat -->
        <div v-if="activeNav === 'coaching'" class="coaching">
          <coaching />
        </div>

        <!--section Profil -->
        <div v-if="activeNav === 'profile'" class="profil">
          <profil />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { RouterView } from 'vue-router'
import { ref, computed,onMounted } from 'vue'
import dashboard from './dashboard.vue'
import programs from './programs.vue'
import exercices from './exercices.vue'
import planning from './planning.vue'
import statistics from './statistics.vue'
import coaching from './coaching.vue'
import profil from './profil.vue'
import {personalInfor} from './stores/user.js';
import {loadUserFromStorage} from './stores/user.js';
import FitnessForm from './formConnect.vue';
//console.log(personalInfor.value);

onMounted(() => {
  const success = loadUserFromStorage();
  if (success) {
   console.log("data saved") 
  }else{
    console.log("data not saved")
  }
});

//====================variable===================
const unreadNotificationsCount = ref(2)
const activeNav = ref('dashboard');
const showNotifications = ref(false);
const darkMode = ref(false);

//===================sidebar-nav===================
const App = ref([{ id: 'nameApp', name: personalInfor.value.GymName, icon: `fas fa-dumbbell` }])

//dashboard -> nav
const navItems = ref([
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: `fas fa-home`,
  },
  {
    id: 'programs',
    label: 'Programs',
    icon: `fas fa-list-alt`,
  },
  {
    id: 'exercices',
    label: 'Exercices',
    icon: `fas fa-running`,
  },
  {
    id: 'planning',
    label: 'Planning',
    icon: `fas fa-calendar-alt`,
  },
  {
    id: 'statistics',
    label: 'Statistics',
    icon: `fas fa-chart-line`,
  },
  {
    id: 'coaching',
    label: 'Coaching',
    icon: `fa-solid fa-comment-dots`,
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: `fas fa-user`,
  },
])

const userInfo = computed(() => [
  { id: personalInfor.value.id, name: personalInfor.value.fullName,pic:`https://img.freepik.com/premium-vector/man-professional-business-casual-young-avatar-icon-illustration_1277826-617.jpg?semt=ais_hybrid&w=740&q=80`,icon: 'fas fa-user'},
])

const setActiveNav = (navId) => {
    activeNav.value = navId;
    if (window.innerWidth <= 1024) {
      document.querySelector('.sidebar-nav').classList.remove('active');
    }
};

const activeNavTitle = computed(() => {
  const item = navItems.value.find(item => item.id === activeNav.value);
  return item ? item.label : 'Dashboard';
});


const toggleMobileMenu = () => {
    document.querySelector('.sidebar-nav').classList.toggle('active');
};

const toggleTheme = () => {
  let d = ref("false");
                    if (darkMode.value) {
                      document.body.classList.remove('dark-mode');
                      d = darkMode.value;
                        localStorage.setItem('fitness-theme', 'light');
                    } else {
                      d.value = !darkMode.value;
                        document.body.classList.add('dark-mode');
                        localStorage.setItem('fitness-theme', 'dark');
                    }
                    const currentTheme = (d.value === true)? "dark" :"light";
                    document.body.setAttribute('data-bs-theme',currentTheme === 'dark'? 'dark' : 'light')
};

const isSidebarCollapsed = ref(false);
const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
};


const isSubmitted = ref(false)
const onFormSuccess = () => {
  isSubmitted.value = true;
}

onMounted(()=>{
  if(localStorage.getItem('fitnessUser')){
   isSubmitted.value = true; 
  }
})

// Notifications
                const notifications = ref([
                    { id: 1, title: 'Séance à venir', message: 'Votre séance de Full body commence dans 1 heure', time: new Date(Date.now() - 1800000), read: false },
                    { id: 2, title: 'Objectif atteint', message: 'Félicitations! Vous avez battu votre record de développé couché', time: new Date(Date.now() - 86400000), read: false },
                    { id: 3, title: 'Nouveau programme', message: 'Un nouveau programme de yoga est disponible', time: new Date(Date.now() - 172800000), read: true },
                    { id: 4, title: 'Rappel d\'hydratation', message: 'N\'oubliez pas de boire suffisamment d\'eau aujourd\'hui', time: new Date(Date.now() - 3600000), read: false }
                ]);

                const toggleNotifications = () => {
                    showNotifications.value = !showNotifications.value;
                };

</script>
<style scope>
      body{
        background-color: #f5f7fa;
        color: var(--dark-color);
        line-height: 1.6;
        transition: all 0.3s ease;
        overflow: hidden;
      }

      .AppBody{
        display: flex;
        height: 100vh;
        width: 100vw;
      }

      /* Sidebar Navigation */
      .sidebar-nav {
        width: var(--sidebar-width);
        background-color: var(--primary-color);
        color: white;
        height: inherit;
        /*padding: 10px;*/
        /*display: flex;
        flex-direction: column;
        transition: all 0.3s ease;
        box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);*/
      }

      .sidebar-header {
        padding: 8px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        /*display: flex;
            align-items: center;
            justify-content: space-between;*/
      }

      .sidebar-header .logo {
        display: flex;
        align-items: center;
        gap: 10px;
        overflow: hidden;
      }

      .sidebar-header .logo i {
        font-size: 2rem;
        color: var(--secondary-color);
      }

      .sidebar-header .logo h2 {
        font-size: 1.09rem;
    white-space: nowrap;
    font-family: cursive;
    font-weight: bold;
      }

      .sidebar-header .profileUser {
        display: flex;
        align-items: center;
        gap: 10px;
        justify-content: center;
        padding-top: 10px;
        font-size: 1.2rem;
      }

      .sidebar-nav ul li span {
        display: flex;
        /*justify-content: center;*/
        gap: 10px;
        align-items: center;
        font-size: 1.31rem;
      }

      .nav-menu {
        /*flex-grow: 1;
            padding: 20px 0;
            overflow-y: auto;*/
        padding: 20px 0;
        /* overflow-y: auto; */
        display: flex;
        justify-content: center; 
        /* align-items: center; */
        gap: 10px;
        flex-direction: column;
      }

      .nav-item {
        padding: 15px 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 15px;
        transition: all 0.3s ease;
        border-left: 3px solid transparent;
      }

      .nav-item.active {
       background-color: rgba(52, 152, 219, 0.2);
      border-left: 3px solid var(--secondary-color);
     }

      .nav-item:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }

      /*content*/
      .content {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .top-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 30px;
        background-color: white;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
        z-index: 10;
      }


      /*toggle*/
      /* From Uiverse.io by ahmedyasserdev */
      .burger {
        display: inline-block;
        cursor: pointer;
        z-index: 1000;
      }

      .burger span {
        display: block;
        width: 30px;
        height: 3px;
        background: #333;
        margin: 6px 0;
        transition:
          transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55),
          opacity 0.3s ease;
      }

      #burger-checkbox {
        display: none;
      }

      #burger-checkbox:checked + .burger span:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
      }

      #burger-checkbox:checked + .burger span:nth-child(2) {
        opacity: 0;
        transform: translateX(-20px);
      }

      #burger-checkbox:checked + .burger span:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
      }

      /*-----------------------*/
      .top-header .notification-bell {
        position: relative;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--dark-color);
      }

      .top-header .notification-badge {
        position: absolute;
        top: -5px;
        right: -5px;
        background-color: var(--accent-color);
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        font-size: 0.8rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .top-header .header-actions {
        display: flex;
        align-items: center;
        gap: 20px;
      }

      .top-header .header-title {
        text-align: center;
        color: var(--colorTitleDashB);
        text-shadow: 0 0 10px rgba(76, 201, 240, 0.5);
        text-transform: uppercase;
      }

      /*toggle mode->dark or light*/
      /* From Uiverse.io by andrew-demchenk0 */
      .switch {
        font-size: 17px;
        position: relative;
        display: inline-block;
        width: 64px;
        height: 34px;
      }

      .switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }

      .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #73c0fc;
        transition: 0.4s;
        border-radius: 30px;
      }

      .slider:before {
        position: absolute;
        content: "";
        height: 30px;
        width: 30px;
        border-radius: 20px;
        left: 2px;
        bottom: 2px;
        z-index: 2;
        background-color: #e8e8e8;
        transition: 0.4s;
      }

      .sun svg {
        position: absolute;
        top: 6px;
        left: 36px;
        z-index: 1;
        width: 24px;
        height: 24px;
      }

      .moon svg {
        fill: #73c0fc;
        position: absolute;
        top: 5px;
        left: 5px;
        z-index: 1;
        width: 24px;
        height: 24px;
      }

      /* .switch:hover */
      .sun svg {
        animation: rotate 15s linear infinite;
      }

      @keyframes rotate {
        0% {
          transform: rotate(0);
        }

        100% {
          transform: rotate(360deg);
        }
      }

      /* .switch:hover */
      .moon svg {
        animation: tilt 5s linear infinite;
      }

      @keyframes tilt {
        0% {
          transform: rotate(0deg);
        }

        25% {
          transform: rotate(-10deg);
        }

        75% {
          transform: rotate(10deg);
        }

        100% {
          transform: rotate(0deg);
        }
      }

      .input:checked + .slider {
        background-color: #183153;
      }

      .input:focus + .slider {
        box-shadow: 0 0 1px #183153;
      }

      .input:checked + .slider:before {
        transform: translateX(30px);
      }

      /*messages*/
      .notification-dropdown{
     position: absolute;
    top: 50px;
    right: 0;
    border-radius: 0px 0px 10px 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    width: 350px;
    max-height: 0;
    overflow-y: auto;
    z-index: 1000;
    transform: translate(10px, 10px);
    max-height: 0;
    transition: max-height 0.5s ease;
      }

    body.dark-mode .notification-dropdown.active {
    max-height: 400px;
    transition: max-height 0.5s cubic-bezier(0.4, 0, 1, 1);
    background: linear-gradient(175deg, #4d6d8dd9, #251f1f);
    filter: drop-shadow(2px 4px 2px black);
    padding:6px;
     }

     .notification-dropdown.active {
    max-height: 400px;
    transition: max-height 0.5s cubic-bezier(0.4, 0, 1, 1);
    background: white;
    filter: drop-shadow(2px 4px 2px black);
    padding:6px;
     }

      .notification-header {
    padding: 15px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
    }

/*--------------- */
      .content .content-area {
        flex-grow: 1;
        padding: 30px;
        overflow-y: auto;
        overflow-x: hidden;
      }

      .content .content-area .card {
        background-color: white;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow);
        padding: 25px;
        transition: transform 0.3s ease;
      }

      .content-area .card .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }

      .content-area .card .card-title {
        font-size: 1.3rem;
        color: var(--primary-color);
        display: flex;
        align-items: center;
        gap: 10px;
        justify-content: center;
      }


/*-----------------responsive--------------*/
@media (max-width: 400px) {
  .dashboard, .programmes, .statistiques, .profil {
    display: grid;
    justify-content: center;
    place-items: center;
  }
}
</style>
