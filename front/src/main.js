import '/src/style.css';
import { createApp } from 'vue'
import { createPinia } from 'pinia'
//import './style.css';

import App from './App.vue'
import router from './router'

try{
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
}catch(e){
  console.log(e.message)  
}