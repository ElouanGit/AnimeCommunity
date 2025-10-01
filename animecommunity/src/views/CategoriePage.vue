<template>
  <div class="categorie-page">
    <h1 class="genre-title">Genre Sélectionné</h1>

    <div v-if="animes && animes.length" class="animes-grid">
      <div v-for="anime in animes" :key="anime.mal_id" class="anime-card">
        <router-link :to="`/details/${anime.mal_id}`" class="scroll-link">
          <img :src="anime.images?.jpg?.image_url || ''" alt="" />
          <p class="title">{{ anime.title }}</p>
        </router-link>
      </div>
    </div>

    <p v-else-if="!loading" class="no-animes">Aucun anime trouvé pour ce genre.</p>

    <div v-if="loading" class="loader">Chargement...</div>

    <div v-if="!loading && animes.length >= limit" class="load-more-container">
      <button @click="loadMore" class="load-more-btn">Voir plus</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      genreId: null,
      genreName: "",
      animes: [],
      page: 1,
      limit: 20,
      loading: false,
    };
  },
  async mounted() {
    this.genreId = this.$route.params.genreId;
    this.genreName = this.$route.params.genreName;
    await this.fetchAnimes();
  },
  methods: {
    async fetchAnimes() {
      this.loading = true;
      try {
        const res = await fetch(
          `https://api.jikan.moe/v4/anime?genres=${this.genreId}&page=${this.page}&limit=${this.limit}`
        );
        const data = await res.json();
        if (data?.data) {
          this.animes = [...this.animes, ...data.data]; // ajoute les nouveaux animes
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des animes:", error);
      } finally {
        this.loading = false;
      }
    },
    async loadMore() {
      this.page++;
      await this.fetchAnimes();
    },
  },
};
</script>

<style scoped>
*{
    text-decoration: none;
}
.categorie-page {
  padding: 2rem;
}

.genre-title {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #e50914;
}

.animes-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.anime-card {
  flex: 0 0 160px;
  border-radius: 12px;
  overflow: hidden;
  background-color: white;
  border: 3px solid red;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  
}

.anime-card:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.anime-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.anime-card p {
  font-weight: bold;
  font-size: 0.9rem;
  margin: 0.5rem 0;
  color: black;

}

.no-animes {
  font-size: 1.2rem;
  color: gray;
}

.loader {
  font-size: 1.2rem;
  color: gray;
  margin: 2rem 0;
}

.load-more-container {
  display: flex;
  justify-content: center;
  margin: 2rem 0;
}

.load-more-btn {
  background-color: red;
  color: white;
  padding: 10px 20px;
  font-size: 20px;
  font-weight: bold;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.load-more-btn:hover {
  background-color: darkred;
  transform: scale(1.05);
}
</style>
