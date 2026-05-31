<template>
                    <div class="profil-grid">
                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-user-circle"></i> Personal Information</h3>
                            <div class="user-info-details" v-for="user in profil" :key="user.id">
                                <div class="info-item">
                                    <label>Full name:</label>
                                    <span>{{user.fullName}}</span>
                                </div>
                                <div class="info-item">
                                    <label>Age:</label>
                                    <span>{{user.age}}</span>
                                </div>
								<div class="info-item">
                                    <label>Email:</label>
                                    <span>{{user.email}}</span>
                                </div>
                                <div class="info-item">
                                    <label>Level:</label>
                                    <span>{{user.level}}</span>
                                </div>
                                <div class="info-item">
                                    <label>Purpose:</label>
                                    <span>{{user.purpose}}</span>
                                </div>
                                <div class="info-item">
                                    <label>Member Since: </label>
                                    <span>{{user.membersSince}}</span>
                                </div>
                            </div>
                            <button class="btn btn-primary mt-3" style="width: 100%;
    " @click="openModal('change')" >Edit profile</button>
                        </div>

                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-cog"></i> Profile Settings</h3>
                            <div class="settings">
                                <div class="setting-item">
                                    <label>Email Notifications</label>
                                    <input type="checkbox" >
                                </div>
                                <div class="setting-item">
                                    <label>Push notifications</label>
                                    <input type="checkbox" >
                                </div>
                                <div class="setting-item">
                                    <label>Workouts reminders</label>
                                    <input type="checkbox" >
                                </div>
                                <div class="setting-item">
                                    <label>Language</label>
                                    <select >
                                        <option value="fr">French</option>
                                        <option value="en">English</option>
                                    </select>
                                </div>
                            </div>
                        </div>


                        <div class="card" v-if="ifManager && ifManager !== 'user'">
                            <h3 class="card-title"><i class="fas fa-cog"></i> Member Management</h3>
                            <div class="settings">
                                
                                <ul v-for="users in allUser" :key="users.id">
                                    <li>Fullname:{{users.fullName}}</li>
                                    <li>Email:{{users.email}}</li>
                                    <li>Password:{{users.password}}</li>
                                    <li>height:{{users.height}}</li>
                                    <li>weight:{{users.weight}}</li>
                                    <li>Age:{{users.age}}</li>
                                    <li>Member since:{{users.memberSince}}</li>
                                    <hr>
                                </ul>
                                
                            </div>
                        </div>



                        <div class="card" v-if="ifManager && ifManager !== 'user'">
                            <h3 class="card-title"><i class="fas fa-cog"></i> Gestion des membres</h3>
                            <div class="settings">
                                
                                <ul>
                                    <li>FullName:jhon Doe</li>
                                    <li>Email:jhonDoe@gmail.com</li>
                                    <li>Password:1234567890</li>
                                    <li>height:175</li>
                                    <li>weight:54</li>
                                    <li>Age:24</li>
                                    <li>Member since:12/04/25</li>
                                    <hr>
                                </ul>
                    
                                <ul>
                                    <li>FullName:Marie Doe</li>
                                    <li>Email:marieDoe@gmail.com</li>
                                    <li>Password:1434567890</li>
                                    <li>height:185</li>
                                    <li>weight:64</li>
                                    <li>Age:26</li>
                                    <li>Member since:12/04/25</li>
                                </ul>
                                
                                
                            </div>
                        </div>


                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-shield-alt"></i> Security</h3>
                            <div class="security-settings">
                                <button class="btn btn-secondary securityStyle" @click="openModal('modify')" >
                                    Change Password
                                </button>
                                <button class="btn btn-secondary securityStyle" >
                                    Active Connections
                                </button>
                                <button  class="btn btn-danger securityStyle"  @click="deleteAccount">
                                   Delete account
                                </button>
                                <button class="btn btn-secondary securityStyle" @click="disconnect">
                                    Disconnect
                                </button>
                            </div>
                        </div>

                        <modificationAndEdit
      :is-open="modalState.visible" 
      :mode="modalState.currentMode" 
      @close="modalClose"
      @success="handleModalSucces"
    />


                    </div>		
</template>
<script setup>
import {ref,computed,reactive,onMounted} from "vue";
import {personalInfor} from './stores/user.js';
import modificationAndEdit from './overlay.vue';
//import {loadTypeUserFromStorage} from './formConnect.vue';

const formData = reactive({ fullname: '', email: '', password: '',age:null,purpose:'',height:null,weight:null})
const ifManager = ref('');

let parseData;
const storedSuccess = localStorage.getItem("Type-Account-Fitness");
if (storedSuccess) {
    parseData = JSON.parse(storedSuccess);
    //Object.assign(success,parseData);
    ifManager.value = parseData.type;
    //console.log(parseData);
}

console.log(parseData);

const profil = computed(()=> [{
		fullName:personalInfor.value.fullName,
		age:personalInfor.value.age,
		level:personalInfor.value.level,
		purpose:personalInfor.value.purpose,
		membersSince:personalInfor.value.membersSince,
		email:personalInfor.value.email,
		exercices:personalInfor.value.exercices,
		programs:personalInfor.value.programs,
}]);

        
 const modalState = reactive({
  visible: false,
  currentMode: 'modify',
});

const openModal = (mode) => {
  modalState.currentMode = mode;
  modalState.visible = true;
};

const allUser = computed(() => [{
    fullName:"jhon Doe",email:"jhondoe@gmail.com",password:"123456789",height:157,weight:54,age:67,memberSince:"12/04/26",id:10224578
},{
    fullName:"Marie Doe",email:"mariedoe@gmail.com",password:"12345678900",height:170,weight:54,age:37,memberSince:"02/03/26",id:90224778
}])

       const editProfile = async(data) => {
         const {fullname,password,age,purpose,height,weight} = data;

         if (!fullname || !password || !age || !purpose || !height || !weight) {
          alert("Please fill out all blanks.");
          return;
         }

         try {
           //const endpoint = modalState.currentMode === 'login' ? '/api/signIn' : '/api/modify';
        const resp = await fetch('/api/changeAll', {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({fullname,password,age,purpose,height,weight,email:personalInfor.value.email})
        });

        if (resp.ok) {
            alert("Profile updated successfully!");
            //Object.assign(user,data.profil);
            localStorage.removeItem('fitnessUser');
            localStorage.removeItem('Type-Account-Fitness');
            window.location.reload(); 
            modalClose();
        } else {
            const err = await resp.json();
            alert(`Update failed: ${err.error || 'Unknown error'}`);
        }
    } catch (e) {
        console.error(`System error: ${e.message}`);
        alert("The server could not be contacted");
    }   
       }



        const changePassword = async(data) => {
         const {email,password } = data;
           if (!email || !password) {
            alert("Please fill out all blanks");
            return;
            } 

        try {
        const resp = await fetch('/api/modify', {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ email, password,oldEmail:personalInfor.value.email,oldPassword: personalInfor.value.password})
        });

        if (resp.ok) {
            const result = await resp.json();
            alert("Password modified successfully!");
            localStorage.removeItem('fitnessUser');
            localStorage.removeItem('Type-Account-Fitness');
            window.location.reload(); 
            modalClose();
        } else {
            const errorData = await resp.json();
            alert(`Error: ${errorData.error}`);
        }
    } catch (e) {
        console.error(`System error: ${e.message}`);
        //alert("The server could not be contacted");
        alert(`System error: ${e.message}`);
    }
        }

        const deleteAccount = () => {
           if(confirm("Do you want to delete this account")){
             alert("account delete with succes")
           } 
        }

        const disconnect = () =>{
         if(confirm("Do you want to disconnect this account ?")){
           localStorage.removeItem('fitnessUser');
           localStorage.removeItem('Type-Account-Fitness');
           window.location.reload(); 
         }  
        }


(async () => {
  try {
    const response = await fetch('/api/admin/AllCollection', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        email: parseData.email,
        localId:parseData.localId
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Erreur lors de la récupération des données");
    }

    const data = await response.json();
    console.log("Données de la collection récupérées avec succès :", data);

    // adminDocuments.value = data;

  } catch (error) {
    console.error("Erreur dashboard admin :", error.message);
    //alert(`Erreur : ${error.message}`);
  }
})();




        const modalClose = () => {
         modalState.visible = false
        }

        const handleModalSucces =(formData) =>{
         if(!(modalState.currentMode === 'change')){
          changePassword(formData)
         }else{
           editProfile(formData);
         }
        }

</script>
<style scope>
.card .setting-item {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    line-height: 50px;
}

.card .security-settings {
    flex-direction: column;
    display: flex;
    gap: 10px;
}
</style>