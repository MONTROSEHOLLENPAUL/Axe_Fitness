<template>
                    <div class="statistique-grid">
                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-chart-pie"></i> Workout Breakdown</h3>
                            <div class="chart-container">
                                <canvas ref="pieChart"></canvas>
                            </div>
                        </div>
                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-weight"></i>The trend of Weight</h3>
                            <div class="chart-container">
                                <canvas ref="weightChart"></canvas>
                            </div>
                        </div>
                        <div class="card">
                            <h3 class="card-title"><i class="fas fa-trophy"></i> Personal Bests</h3>
                            <div class="records">
                                <div class="record-item" >
                                    <div class="record-exercise"> Développé couché </div>
                                    <div class="record-value"> 120 kg </div>
                                    <div class="record-date"> 15/01/2024 </div>
                                </div>
                            </div>
                        </div>
                    </div>
</template>
<script setup>
import {graphe} from "./graphe.js";
const {pieChart,weightChart} = graphe();
</script>