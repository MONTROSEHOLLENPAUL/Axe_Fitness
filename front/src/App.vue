<template>
<div v-if="!isSubmitted" id="formLoginOrSignIn">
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
              <input type="checkbox" class="input" />
              <span class="slider"></span>
            </label>
          </div>

          <!-- Notifications -->
          <div class="notification-container" style="position: relative">
            <div class="notification-bell">
              <i class="fas fa-bell"></i>
              <span v-if="unreadNotificationsCount > 0" class="notification-badge">{{
                unreadNotificationsCount
              }}</span>
            </div>

            <div class=""></div>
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
</script>
