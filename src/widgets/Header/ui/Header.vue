<template>
  <header class="header">
    <nav class="nav">
      <h1 class="logo">MyCompany</h1>
      <ul class="menu">
        <li><a href="#hero">О компании</a></li>
        <li><a href="#form">Заявка</a></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background: #1a1a1a;
  color: #fff;
  padding: 1rem 2rem;
}
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.menu {
  display: flex;
  gap: 1.5rem;
}
.menu a {
  color: inherit;
  font-weight: 500;
}
</style>
