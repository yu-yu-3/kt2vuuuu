
<script setup lang="ts">
import { ref } from 'vue'

const formData = ref({
  login: '',
  password: ''
})

const handleSubmit = () => {
  console.log('Вход:', formData.value)
 
}
</script>

<template>
  <div class="login-container">
    <h2>Вход в систему</h2>
    
    <form>
      <div class="form-group">
        <label for="login">Логин</label>
        <input id="login" v-model="formData.login" type="text" placeholder="Введите логин" required>
      </div>
      
      <div class="form-group">
        <label for="Parol">Пароль</label>
        <input id="Parol" v-model="formData.password" type="Parol" placeholder="Введите пароль" required>
      </div>
      
       <router-link to="/exchange">
            <button>Voyti</button>
            </router-link>
    </form>
  </div>
</template>

<style scoped>
.login-container {
  max-width: 350px;
  margin: 50px auto;
  padding: 30px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}




input {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  font-size: 16px;
  box-sizing: border-box;
}





</style>