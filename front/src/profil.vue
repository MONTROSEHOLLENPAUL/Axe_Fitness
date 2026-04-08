<template>
                    <div class="dashboard-grid">
                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-user-circle"></i> Personal Infor</h3>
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
    ">Edit profile</button>
                        </div>

                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-cog"></i> Profile Settings</h3>
                            <div class="settings">
                                <div class="setting-item">
                                    <label>Email Notificatons</label>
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

                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-shield-alt"></i> Security</h3>
                            <div class="security-settings">
                                <button class="btn btn-secondary securityStyle">
                                    Change Password
                                </button>
                                <button class="btn btn-secondary securityStyle" >
                                    Active Connections
                                </button>
                                <button class="btn btn-secondary securityStyle">
                                   Export Data
                                </button>
                            </div>
                        </div>
                    </div>		
</template>
<script setup>
import {computed } from "vue";
import {personalInfor} from './stores/user.js';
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
</script>