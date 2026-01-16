import Vue from 'vue';
import VueRouter from 'vue-router';
import { createPinia } from 'pinia';

Vue.use(VueRouter);

const app = new Vue({
  el: '#app',
  pinia: createPinia(),
  template: '<div><h1>Admin Dashboard</h1></div>'
});
