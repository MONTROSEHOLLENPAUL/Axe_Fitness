<template>
<div class="card" style="height:75vh">
                            <div class="card-header">
                                <h3 class="card-title"><i class="fa-solid fa-comment-dots"></i>services coaching</h3>
                            </div>
                            <div class="chart-container chatbot">
                               <!---<div class="AIMsg"><p>{{AI}}</p></div>
                               <div class="userMsg"><p>{{USER}}</p></div>-->

                               <div v-for="(msg, i) in messages" :key="i" :class="['message', msg.role]">
                                  <div class="bubble">{{ msg.content }}</div>
                               </div>

                            </div>
							<div class="UserInput">
                <input v-model="userInput" type="text" placeholder="Ask a question" class="form-control" @keyup.enter = "chatBot"/>
              </div>
                        </div>
</template>
<script setup>
import { ref, onMounted, nextTick} from 'vue'
import { user } from './stores/user.js'

const userInput = ref('')

const messages = ref([]);

onMounted(() => {
  messages.value.push({ 
    role: 'assistant', 
    content: `Hello ${user.fullName || 'there'}, I'm your assistant coach, ask me anything you want` 
  });
});

const chatBot = async() => {
    if(userInput.value.trim() === '') {
        alert(`Please enter a question ${user.fullName || 'there'}`);
        return;
    }
    try {
      messages.value.push({ role: 'user', content: userInput.value });
      
  const response = await fetch('/api/chat',{
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify({ 
      messages: messages.value,
      userData: {
        name: user.fullName,
        weight: user.weight,
        sexe: user.sexe,
        age: user.age,
      }
    })
  });

if(!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
    return;
}

  const data = await response.json();
  messages.value.push({ role: 'assistant', content: data.reply });  
    } catch (e) {
      messages.value.push({ role: 'assistant', content: `I'm not available at the moment, try again later` })
      console.log(e.message);   
    }
    userInput.value = '';
    nextTick();
}
</script>
<style scope>
.card .UserInput{
  position:absolute;
  bottom:0;
  width:100%;
  left:0;
}

.chart-container.chatbot {
  padding: 0.5rem;
  overflow:hidden;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: overlay;
}

/* Bulles de dialogue */
.message { display: flex; }
.message.user { justify-content: flex-end; }
.message.assistant { justify-content: flex-start; }

.bubble {
  padding: 10px 15px;
  border-radius: 18px;
  max-width: 80%;
}
.user .bubble { background: #6366f1; color: white; }
.assistant .bubble { background: #e0e0e0; color: #333; }

</style>