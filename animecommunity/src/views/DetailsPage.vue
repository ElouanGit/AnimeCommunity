<template>
  <div class="details-container" v-if="anime">
    <img :src="anime.images.jpg.large_image_url" alt="cover" class="cover" />

    <div class="details-anime">
      <h1 class="anime-title">{{ anime.title }}</h1>

      <div class="score-container">
        <span class="score">{{ anime.score }}</span>
        <img src="@/assets/redstar.png" alt="redstar" class="star" />
        <span class="out-of">/10</span>
      </div>
      <h3 class="reviews">({{ anime.scored_by }} users reviews)</h3>
      <p>Statue : {{ anime.status }}</p>
      <p class="genres">
        <strong>Genres:</strong>
        <span v-for="g in anime.genres" :key="g.mal_id" class="genre-tag">
          {{ g.name }}
        </span>
      </p>

      <p class="synopsis">{{ anime.synopsis }}</p>
      <div v-if="anime.trailer && anime.trailer.embed_url" class="trailer-container">
  <h3>Trailer</h3>
  <iframe
    :src="anime.trailer.embed_url"
    frameborder="0"
    allowfullscreen
    class="trailer-frame"
  ></iframe>
</div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const anime = ref(null);

async function fetchAnime(id) {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
  const data = await res.json();
  anime.value = data.data;
}

onMounted(() => {
  fetchAnime(route.params.id);
});

watch(
  () => route.params.id,
  (newId) => {
    fetchAnime(newId);
  }
);
</script>

<style scoped>
.details-container {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.05);
 
  padding: 2rem;
  backdrop-filter: blur(10px);
 
}

.cover {
  width: 100%;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

.details-anime {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.anime-title {
  font-size: 2rem;
  font-weight: 700;
}

.score-container {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #1c1c1c;
  padding: 6px 12px;
  border-radius: 12px;
  width: fit-content;
  font-weight: bold;
  color: #ff4d4d;
  box-shadow: 0 2px 8px rgba(255, 77, 77, 0.3);
}

.score {
  font-size: 1.5rem;
}

.star {
  width: 24px;
  height: 24px;
}

.out-of {
  color: #aaa;
  font-size: 0.9rem;
}

.reviews {
  color: #bbb;
  font-size: 0.95rem;
}

.genres {
  font-size: 1rem;
}

.genre-tag {
  display: inline-block;
  background: linear-gradient(135deg, #ff4d4d, #ff8080);
  color: white;
  padding: 4px 12px;
  margin: 0 4px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: default;
}

.genre-tag:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(255, 77, 77, 0.6);
}

.synopsis {
  line-height: 1.6;
 
}
.trailer-container {
  margin-top: 2rem;
}

.trailer-frame {
  width: 100%;
  max-width: 640px;
  height: 360px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.5);
}

</style>
