<script setup lang="ts">
import cls from "../styles/Header.module.scss";
import { ref } from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<template>
  <header :class="cls.header">
    <nav :class="cls.nav">
      <h1 :class="cls.logo">GetVisa</h1>
      
      <button 
        :class="[cls.burger, isMenuOpen && cls.burgerOpen]" 
        @click="toggleMenu"
        aria-label="Открыть меню"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul :class="[cls.menu, isMenuOpen && cls.menuOpen]">
        <li><a href="#hero" @click="closeMenu">О компании</a></li>
        <li><a href="#form" @click="closeMenu">Заявка</a></li>
      </ul>

      <div 
        :class="[cls.overlay, isMenuOpen && cls.overlayOpen]" 
        @click="closeMenu"
      ></div>
    </nav>
  </header>
</template>
