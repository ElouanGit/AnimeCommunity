<template>
  <div id="page-background">
    <div class="navbar-container">
      <nav class="navbar">
        <div class="logo">AnimeCommunity</div>

        <ul class="nav-links">
          <li>
            <router-link class="nav-item" to="/"> home </router-link>
          </li>
          <li>
            <router-link class="nav-item" to="/search">explore</router-link>
          </li>
          <li><router-link class="nav-item" to="/about">about</router-link></li>
        </ul>

        <div class="search-wrapper" ref="searchWrapper">
          <input
            v-model="search"
            type="text"
            placeholder="Search anime..."
            class="search-input"
          />

          <ul v-if="results.length > 0" class="results-list">
            <li
              v-for="anime in results"
              :key="anime.mal_id"
              class="result-item"
            >
              <router-link
                :to="`/details/${anime.mal_id}`"
                class="result-link"
                @click="clearSearch"
              >
                <img :src="anime.images.jpg.image_url" alt="cover" />
                <span>{{ anime.title }}</span>
              </router-link>
            </li>
          </ul>
        </div>

        <div class="actions">
          <router-link
          to="/form"
          >
            <button class="btn">S'inscrire</button>
          </router-link>
          <router-link
          to="/form"
          >
          <button class="btn">Connexion</button>
          </router-link>
        </div>
      </nav>
    </div>

    <router-view></router-view>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";

const search = ref("");
const results = ref([]);
const searchWrapper = ref(null);

let timeout = null;

function clearSearch() {
  search.value = "";
  results.value = [];
}

watch(search, (newVal) => {
  clearTimeout(timeout);
  if (newVal.trim() === "") {
    results.value = [];
    return;
  }

  timeout = setTimeout(async () => {
    try {
      const res = await fetch(
        `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
          newVal
        )}&limit=15`
      );
      const data = await res.json();
      results.value = data.data;
    } catch (err) {
      console.error("Erreur API Jikan:", err);
    }
  }, 400);
});

function handleClickOutside(event) {
  if (searchWrapper.value && !searchWrapper.value.contains(event.target)) {
    results.value = [];
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap");

* {
  font-family: "Poppins", sans-serif;
  box-sizing: border-box;
}

#page-background {
  background-color: #f8f4f0;
  min-height: 100vh;
}

.navbar-container {
  display: flex;
  justify-content: center;
  padding: 1.2rem 2rem;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  background: red;
  padding: 18px 3rem;
  border-radius: 20px;
  width: 100%;
  max-width: 1400px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

.logo {
  font-size: 1.6rem;
  font-weight: 700;
  color: white;
  letter-spacing: 1px;
}

.nav-links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 6px 14px;
  border-radius: 12px;
}

.nav-item:hover {
  background: white;
  color: red;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}

.search-wrapper {
  position: relative;
  flex-shrink: 0;
}

.search-input {
  border: none;
  outline: none;
  padding: 0.6rem 1rem;
  border-radius: 50px;
  width: 240px;
  transition: all 0.3s ease;
}

.search-input:focus {
  width: 300px;
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.4);
}

.results-list {
  position: absolute;
  top: 110%;
  left: 0;
  width: 100%;
  background: white;
  border-radius: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  list-style: none;
  margin: 0.4rem 0 0 0;
  padding: 0.5rem 0;
  z-index: 1000;

  max-height: 300px;
  overflow-y: auto;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
  transition: background 0.2s;
  border-radius: 12px;
}

.result-item:hover {
  background: #ffe5e5;
}

.result-item img {
  width: 35px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.result-link {
  color: black;
  text-decoration: none;
  display: flex;
  gap: 5px;
}

.btn {
  padding: 12px 2.2rem;
  border: 1px solid black;
  border-radius: 50px;
  background: white;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn:hover {
  background: red;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
