<template>
  <div class="explore-page">
    <div class="hero-slider" v-if="seasonAnime.length">
      <div class="hero-slide" v-if="seasonAnime[currentIndex]">
        <div class="overlay">
          <img
            class="hero-bg"
            :src="seasonAnime[currentIndex].images.jpg.large_image_url"
            :alt="seasonAnime[currentIndex].title"
          />
          <div>
            <h1>{{ seasonAnime[currentIndex].title }}</h1>
            <div class="score-container">
              <span class="score">{{ seasonAnime[currentIndex].score }}</span>
              <img src="@/assets/redstar.png" alt="redstar" class="star" />
              <span class="out-of">/10</span>
            </div>

            <p class="synopsis">{{ seasonAnime[currentIndex].synopsis }}</p>

            <router-link
              :to="`/details/${seasonAnime[currentIndex].mal_id}`"
              class="hero-button"
            >
              <img src="/play.png" alt="play" class="hero-icon" />
              <p>VOIR</p>
            </router-link>
          </div>
        </div>
      </div>

      <button class="arrow left" @click="prevSlide">❮</button>
      <button class="arrow right" @click="nextSlide">❯</button>
    </div>
    <div class="genres-header" @click="toggleGenres">
      <h2>Genres</h2>
      <span class="arrowgenre" :class="{ open: showGenres }">▾</span>
    </div>
    <div v-if="showGenres" class="genres-container">
      <router-link
  v-for="g in genres"
  :key="g.mal_id"
  :to="{
    name: 'CategoriePage',
    params: { genreId: g.mal_id },
    query: { genreName: g.name }  // <- ici
  }"
  class="genre-rect"
  :style="{ backgroundColor: getColor(g.name) }"
>
  {{ g.name }}
</router-link>

    </div>
    <h2>Les plus populaires</h2>
    <div class="scroll-container">
      <div v-for="anime in popularAnime" :key="anime.mal_id" class="anime-card">
        <router-link :to="`/details/${anime.mal_id}`" class="scroll-link">
          <img :src="anime.images.jpg.image_url" alt="" />
          <p>{{ anime.title }}</p>
        </router-link>
      </div>
    </div>

    <h2>En ce moment</h2>
    <div class="scroll-container">
      <div v-for="anime in seasonAnime" :key="anime.mal_id" class="anime-card">
        <router-link :to="`/details/${anime.mal_id}`" class="scroll-link">
          <img :src="anime.images.jpg.image_url" alt="" />
          <p>{{ anime.title }}</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ExplorePage",
  data() {
    return {
      genres: [],
      popularAnime: [],
      seasonAnime: [],
      currentIndex: 0,
      slideInterval: null,
      showGenres: false,
      colorMap: {
        Action: "#FF4D4D",
        Adventure: "#FFA500",
        "Avant Garde": "#6A5ACD",
        "Award Winning": "#FFD700",
        "Boys Love": "#FF69B4",
        Comedy: "#FFD700",
        Drama: "#8B0000",
        Fantasy: "#9370DB",
        "Girls Love": "#FF69B4",
        Gourmet: "#FF8C00",
        Horror: "#2F4F4F",
        Mystery: "#483D8B",
        Romance: "#FF1493",
        "Sci-Fi": "#00CED1",
        "Slice of Life": "#ADFF2F",
        Sports: "#1E90FF",
        Supernatural: "#9400D3",
        Suspense: "#800000",
        Ecchi: "#FFB6C1",
        Erotica: "#FF4500",
        Hentai: "#FF6347",
        "Adult Cast": "#FF6347",
        Anthropomorphic: "#20B2AA",
        CGDCT: "#FF69B4",
        Childcare: "#7FFF00",
        "Combat Sports": "#1E90FF",
        Crossdressing: "#FF69B4",
        Delinquents: "#8B0000",
        Detective: "#483D8B",
        Educational: "#20B2AA",
        "Gag Humor": "#FFD700",
        Gore: "#4B0082",
        Harem: "#FFB6C1",
        "High Stakes Game": "#800000",
        Historical: "#8B4513",
        "Idols (Female)": "#FF69B4",
        "Idols (Male)": "#1E90FF",
        Isekai: "#9370DB",
        Iyashikei: "#ADFF2F",
        "Love Polygon": "#FF69B4",
        "Magical Sex Shift": "#FF69B4",
        "Mahou Shoujo": "#FF69B4",
        "Martial Arts": "#FF4D4D",
        Mecha: "#708090",
        Medical: "#20B2AA",
        Military: "#2F4F4F",
        Music: "#FF4500",
        Mythology: "#9370DB",
        "Organized Crime": "#800000",
        "Otaku Culture": "#FF69B4",
        Parody: "#FFD700",
        "Performing Arts": "#FF4500",
        Pets: "#7FFF00",
        Psychological: "#8B008B",
        Racing: "#1E90FF",
        Reincarnation: "#9370DB",
        "Reverse Harem": "#FFB6C1",
        "Love Status Quo": "#FF69B4",
        Samurai: "#8B4513",
        School: "#ADFF2F",
        Showbiz: "#FF4500",
        Space: "#00CED1",
        "Strategy Game": "#FF4D4D",
        "Super Power": "#FF4D4D",
        Survival: "#8B0000",
        "Team Sports": "#1E90FF",
        "Time Travel": "#9370DB",
        Vampire: "#4B0082",
        "Video Game": "#00CED1",
        "Visual Arts": "#FF4500",
        Workplace: "#20B2AA",
        "Urban Fantasy": "#9370DB",
        Villainess: "#FF1493",
        Josei: "#FF6347",
        Kids: "#7FFF00",
        Seinen: "#556B2F",
        Shoujo: "#FF69B4",
        Shounen: "#1E90FF",
      },
    };
  },
  methods: {
    async fetchData() {
      const PopularRes = await fetch(
        "https://api.jikan.moe/v4/top/anime?filter=bypopularity"
      );
      const Populardata = await PopularRes.json();
      this.popularAnime = Populardata.data;

      const SeasonRes = await fetch("https://api.jikan.moe/v4/seasons/now?");
      const Seasondata = await SeasonRes.json();
      this.seasonAnime = Seasondata.data;

      const GenreRes = await fetch("https://api.jikan.moe/v4/genres/anime");
      const GenreData = await GenreRes.json();
      this.genres = GenreData.data;
      this.startAutoplay();
    },
    nextSlide() {
      this.currentIndex = (this.currentIndex + 1) % this.seasonAnime.length;
    },
    prevSlide() {
      this.currentIndex =
        (this.currentIndex - 1 + this.seasonAnime.length) %
        this.seasonAnime.length;
    },
    startAutoplay() {
      this.slideInterval = setInterval(() => {
        this.nextSlide();
      }, 20000);
    },
    stopAutoplay() {
      clearInterval(this.slideInterval);
    },
    getColor(name) {
      return this.colorMap[name] || "#888888";
    },
    toggleGenres() {
      this.showGenres = !this.showGenres;
    },
  },
  mounted() {
    this.fetchData();
  },
  beforeUnmount() {
    this.stopAutoplay();
  },
};
</script>

<style scoped>
*{
  text-decoration: none;
}
.hero-slider {
  height: 70vb;
  border-radius: 28px;
  border: 10px solid red;
  background: rgba(0, 0, 0, 0.9);
}

.hero-slide {
  opacity: 1;
  transition: all 0.4s ease;
}

.hero-link p {
  text-decoration: none;
}
.hero-link img {
  width: 50px;
}

.overlay {
  gap: 10px;
  display: flex;
  position: absolute;
  margin: 1rem;
  margin-top: 2rem;
}
.overlay h1 {
  color: white;
  font-size: 2.5rem;
  margin-bottom: 10px;
  border-bottom: 7px solid red;
  border-radius: 10px;
  display: inline-block;
}
.overlay p {
  color: white;
  font-size: 1rem;
  line-height: 1.4;
}
.overlay img {
  border-radius: 15px;
}
.score-container {
  display: flex;
  align-items: center;
  gap: 6px;
  background: white;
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
.hero-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #e50914;
  color: white;
  font-weight: 600;
  padding: 2px 32px;
  border-radius: 18px;
  text-decoration: none;
  margin-top: 5rem;

  transition: background 0.3s ease, transform 0.2s ease;
}
.hero-button p {
  font-size: 20px;
}

.hero-button:hover {
  background-color: #b20710;
  transform: scale(1.03);
}

.hero-icon {
  width: 28px;
  height: 28px;
}

.star {
  width: 24px;
  height: 24px;
}
.result-link {
  color: white;
  text-decoration: none;
  display: flex;
  gap: 5px;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: red;
  border: none;
  color: white;
  font-size: 2rem;
  padding: 1rem 1rem;
  border-radius: 10%;
  border: 3px solid red;
  cursor: pointer;
  z-index: 10;
}
.arrow.left {
  left: 10px;
}
.arrow.right {
  right: 10px;
}
.arrow:hover {
  background: white;
  color: red;
}

.scroll-container {
  display: flex;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: red #f5f5f5;
  padding: 1rem 0;
}

.anime-card {
  flex: 0 0 160px;
  border-radius: 12px;
  overflow: hidden;
  background-color: white;
  border: 3px solid red;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-right: 1rem;
  margin-left: 1rem;
}
.anime-card:hover {
  transform: scale(1.05);
}
.anime-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 8px;
}
.anime-card p {
  text-decoration: none;
  color: black;
  margin-top: 8px;
  font-size: 0.9rem;
  font-weight: bold;
}
.scroll-link {
  text-decoration: none;
}
.genres-header {
  display: flex;
  align-items: center;
  gap: 10px;
}
.genres-container {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 2rem;
}

.genre-rect {
  flex: 0 0 auto;
  padding: 12px 20px;
  border-radius: 20px;
  color: white;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
}
.arrowgenre {
  background-color: white;
  padding: 3px 4rem;
  border-radius: 10px;
  color: black;
  border: 1px solid red;
  font-size: 2rem;
  cursor: pointer;
  transition: 0.5s;
}
.arrowgenre:hover {
  background-color: red;
  padding: 3px 4rem;
  border-radius: 10px;
  color: white;
  border: 1px solid black;
  font-size: 2rem;
  cursor: pointer;
  transition: 0.5s;
}
.genre-rect:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}
</style>
