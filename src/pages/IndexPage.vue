<script setup lang="ts">

import { ref } from 'vue';


const show = ref(false)

</script>

<template>
    <div>
        <h1 class="logo">Home page</h1>
        <p class="lora">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
             Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.</p>
              <img class="img" src="/public/img/tools 1.png" alt="">
          <router-link to="/auth">
            <button class="baton">Перейти к авторизации</button>
            </router-link>

    </div>
</template>

<style scoped>
.logo {
    /* Home page */

position: absolute;
width: 506px;
height: 85px;
left: 148px;
top: 143px;

font-family: 'Heebo';
font-style: normal;
font-weight: 700;
font-size: 44px;
line-height: 60px;
/* or 136% */

/* Dark Color */
color: #21243D;


}

.lora{
    /* Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. */

position: absolute;
width: 497px;
height: 66px;
left: 148px;
top: 251px;

font-family: 'Heebo';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 24px;

/* Dark Color */
color: #21243D;


}

.baton{
    /* Rectangle 10 */

position: absolute;
width: 208px;
height: 43px;
left: 148px;
top: 359px;

/* Primary */
background: #FF6464;
border-radius: 2px;

}


img{
    /* tools 1 */

position: absolute;
width: 301px;
height: 290px;
left: 765px;
top: 143px;

background: url(tools.png);

}
</style>