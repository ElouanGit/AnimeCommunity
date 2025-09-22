<template>
  <nav class="navbar">
    <div class="logo">AnimeCommunity</div>

    <ul class="nav-links">
      <li><a href="/">Home</a></li>
      <li><a href="/search">Search</a></li>
      <li><a href="/top">Top Anime</a></li>
      <li><a href="/about">About</a></li>
    </ul>

    <input
      v-model="search"
      type="text"
      placeholder="Search anime..."
      @keyup.enter="submitSearch"
      class="search-input"
    />
  </nav>
</template>

<script setup>
import { ref } from "vue";

const search = ref("");

function submitSearch() {
  if (search.value.trim()) {
    console.log("Search for:", search.value);
    search.value = "";
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #222;
  color: #fff;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}

.nav-links li a {
  color: #fff;
  text-decoration: none;
  font-weight: 500;
}

.nav-links li a:hover {
  color: #ff6b6b;
}

.search-input {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  border: none;
  outline: none;
}
</style>
