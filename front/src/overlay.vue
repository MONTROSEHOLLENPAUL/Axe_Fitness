<template>
  <div v-if="isOpen">
    <div class="overlay" :class="{ 'show': isVisible }" 
      @click="closeModal">
    </div>

    <div class="Message show" :class="{ 'show': isVisible }">
      <h2>{{ config.title }}</h2>
      <p>{{ config.text }}</p>
      
      <div class="inputVal">
        <input 
          v-if="mode === 'signup' || mode === 'change'" 
          v-model="formData.fullname" 
          type="text" 
          placeholder="Full name"
        >
        
        <input v-if="mode !== 'change'" v-model="formData.email" type="email" placeholder="Email">
        
        <input 
          v-if="mode !== 'modify' || mode !== 'login'" 
          v-model="formData.password" 
          type="password" 
          placeholder="Password"
        >

        <input v-if="mode !== 'login' && mode !== 'modify'"  v-model="formData.age" type="number" placeholder="Age">

        <input v-if="mode !== 'login' && mode !== 'modify'"  v-model="formData.purpose" type="text" placeholder="Purpose">

        <input v-if="mode !== 'login' && mode !== 'modify'"  v-model="formData.height" type="number" placeholder="Height">

        <input v-if="mode !== 'login' && mode !== 'modify'"  v-model="formData.weight" type="number" placeholder="Weight">

      </div>

      <button @click="handleAction" class="close">
        {{ config.btnText }}
      </button>

      <div class="mode-switch">
         <span @click="closeModal">Cancel</span>
      </div>

    </div>
  </div>
</template>
<script setup>
import { computed, ref, defineProps, defineEmits, watch } from 'vue'

let isVisible = ref(false);
const props = defineProps({
  mode: { type: String, default: 'login' }, // 'login', 'signup', 'modify'
  isOpen: { type: Boolean, default: false }
})

const emit = defineEmits(['close', 'success'])

const formData = ref({ fullname: '', email: '', password: '',age:null,purpose:'',height:null,weight:null})

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    setTimeout(() => {
      isVisible.value = true
    }, 10)
  } else {
    isVisible.value = false
  }
}, { immediate: true })

const config = computed(() => {
  const settings = {
    login: { 
      title: "Login", 
      text: "Welcome back !", 
      btnText: "Login" 
    },
    modify: { 
      title: "Modification", 
      text: "Change password and Email\nEnter your new email and new password", 
      btnText: "Update" 
    },
    change:{
      title:"Edit Profile",
      text:"Edit your profile",
      btnText:"Update"
    }
  }
  return settings[props.mode] || settings.login
})

const closeModal = () => {
  isVisible.value = false
  setTimeout(() => {
    emit('close')
  }, 100)
}

const handleAction = () => {
  console.log(`Action pour le mode : ${props.mode}`, formData.value)
  emit('success', formData.value)
}
</script>
<style scoped>
:root {
	  --bcgColor:#16213eeb;
	  --colorTitle: #4cc9f0;
	  --bcgBox: #1a1a2e;
	  --colorPlayerX: #f72585;
	  --colorPlayerO: #4cc9f0;
	  --colorButton: #5d5d5d;
	  --borderGame: 6px outset #cacaca;
	  --BRadGame:6px;
	  --colorNeon:#4cc9f0;
	  --colorMagenta:#f72585;
      }

.overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 99;
        display: none;
        backdrop-filter: blur(4px);
      }

      .overlay.show {
        display: block;
      }

      .Message {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background-color: rgba(26, 26, 46, 0.95);
        padding: 20px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.7);
        z-index: 100;
        transition: transform 0.5s;
        border: 3px solid #4cc9f0;
        min-width: 30%;
        width: 350px;
      }

      .Message h2 {
        font-size: 1.6rem;
        margin-bottom: 10px;
        color: #4cc9f0;
      }

      .Message p {
        font-size: 1.25rem;
        margin-bottom: 20px;
        line-height: 1.5;
        color: white;
      }

      .Message button {
        background-color: var(--colorMagenta);
        color: white;
        padding: 6px;
        font-size: 1rem;
        cursor: pointer;
        margin: 6px 0 0;
      }

      .Message.show {
        transform: translate(-50%, -50%) scale(1);
      }

      .inputVal input{
        display: block;
    width: 100%;
    height: 2.4rem;
    margin: 6px 0;
    padding: 4px;
    border: none;
    outline: none;
    border-radius: 6px;
      }

      .mode-switch {
  margin-top: 15px;
  font-size: 0.9rem;
  color: #4cc9f0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-decoration: underline;
}

.mode-switch span:hover {
  color: white;
}
</style>