<template>
    <div class="profile-container">


        <div class="profile-content">
            <h1 class="profile-title">My profile</h1>
            
            <div class="profile-info">
                <div class="info-row">
                    <span class="info-label">Username:</span>
                    <span class="info-value">hbingley1</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Name:</span>
                    <span class="info-value">Terry</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Lastname:</span>
                    <span class="info-value">Medhurst</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Gender:</span>
                    <span class="info-value">male</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Email:</span>
                    <span class="info-value">hbingley1@plala.or.jp</span>
                </div>
            </div>
            <img src="" alt="">
        </div>

        
        <div class="footer">
           Copyright ©2020 All rights reserved 
        </div>
    </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.profile-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
}




.profile-title {
    font-size: 32px;
    margin-bottom: 30px;
    color: #333;
}

.profile-info {
    font-size: 18px;
}

.info-row {
    display: flex;
    margin-bottom: 15px;
    line-height: 1.6;
}

.info-label {
    width: 120px;
    color: #666;
   
}



.footer {
    margin-top: 50px;
    padding: 20px 0;
    text-align: center;
    color: #666;        
  
}
</style>