<template>
  <div class="calendar-wrapper">
    <button
      class="arrow arrow-left"
      @click="prevWeek"
      :disabled="currentWeekOffset <= 0"
    >
      <img src="../assets/arrow.png" alt="arrow" />
    </button>

    <div class="calendar">
      <div class="day-names">
        <div class="day-name" v-for="(day, index) in days" :key="day">
          {{ capitalize(day) }} {{ getDateForDay(index) }}
        </div>
      </div>

      <div class="days-wrapper">
        <div class="day-column" v-for="day in days" :key="day">
          <div class="anime-list">
            <div v-if="loading" class="loader">Loading...</div>
            <div v-else>
              <div
                v-for="anime in schedule[day]"
                :key="anime.mal_id"
                class="anime-item"
              >
                <router-link
                  :to="`/details/${anime.mal_id}`"
                  class="result-link"
                  @click="clearSearch"
                >
                  <img :src="anime.images.jpg.image_url" alt="cover" />
                  <span class="anime-time">{{ anime.broadcast?.time || '??:??' }}</span>
                </router-link>
              </div>
              <li v-if="schedule[day].length === 0" class="empty">No anime</li>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button
      class="arrow arrow-right"
      @click="nextWeek"
    >
      <img src="../assets/arrow.png" alt="Flèche droite" />
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

const schedule = ref({
  monday: [],
  tuesday: [],
  wednesday: [],
  thursday: [],
  friday: [],
  saturday: [],
  sunday: []
})

const currentWeekOffset = ref(0)
const loading = ref(false)

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function fetchSchedule(weekOffset = 0) {
  loading.value = true
  try {
    const newSchedule = {}
    for (const day of days) {
      let page = 1
      let hasMore = true
      const dayData = []

      while (hasMore) {
        try {
          const res = await fetch(`https://api.jikan.moe/v4/schedules/${day}?page=${page}&week_offset=${weekOffset}`)
          const data = await res.json()
          dayData.push(...(data.data || []))
          hasMore = data.pagination?.has_next_page || false
          page++
          await delay(800)
        } catch (err) {
          console.error(`Error fetching ${day} page ${page}:`, err)
          hasMore = false
        }
      }
      newSchedule[day] = dayData
    }
    schedule.value = newSchedule
  } finally {
    loading.value = false
  }
}

function nextWeek() {
  currentWeekOffset.value++
  fetchSchedule(currentWeekOffset.value)
}

function prevWeek() {
  if (currentWeekOffset.value > 0) {
    currentWeekOffset.value--
    fetchSchedule(currentWeekOffset.value)
  }
}

onMounted(() => fetchSchedule(currentWeekOffset.value))

function getDateForDay(dayIndex) {
  const today = new Date()
  const diff = today.getDay() === 0 ? -6 : 1 - today.getDay()
  const firstDayOfWeek = new Date(today)
  firstDayOfWeek.setDate(today.getDate() + diff + currentWeekOffset.value * 7)

  const targetDay = new Date(firstDayOfWeek)
  targetDay.setDate(firstDayOfWeek.getDate() + dayIndex)

  const dayNum = targetDay.getDate().toString().padStart(2, '0')
  const monthNum = (targetDay.getMonth() + 1).toString().padStart(2, '0')
  return `${dayNum}/${monthNum}`
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function clearSearch() {}
</script>

<style scoped>
.calendar-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
}

.arrow {
  background: none;
  border: 2px solid #000;
  color: #000;
  font-size: 1.5rem;
  border-radius: 50%;
  padding: 0.5rem;
  cursor: pointer;
}
.arrow-left{
  width: 70px;
  height: 70px;
}
.arrow-left img {
  width: 35px;
  transform: rotate(180deg);
}
.arrow-right{
  width: 70px;
  height: 70px;
}
.arrow-right img{
  width: 35px;
}

.calendar {
  display: flex;
  flex-direction: column;
  border: 4px solid #000;
  border-radius: 12px;
  background-color: #1e1e1e;
}

.day-names {
  display: flex;
  justify-content: space-between;
  border: 2px solid red;
  border-radius: 12px;
  padding: 0.2rem;
  margin-bottom: 0.5rem;
  background-color: red;
}

.day-name {
  flex: 1;
  text-align: center;
  color: black;
  font-weight: bold;
  margin: 0 2px;
  background-color: white;
  border-radius: 10px;
  padding: 0.2rem 0;
}

.days-wrapper {
  display: flex;
  gap: 0.5rem;
}

.day-column {
  background: #2b2b2b;
  flex: 1;
  min-width: 200px;
  max-height: 500px;
  border-radius: 6px;
  display: flex;
  justify-content: center;
}

.anime-list {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  overflow-y: auto;
  padding: 0.3rem;
  max-height: 100%;
  align-items: center;
}

.anime-list::-webkit-scrollbar {
  width: 6px;
}

.anime-list::-webkit-scrollbar-thumb {
  background-color: #ff0000;
  border-radius: 3px;
}

.anime-list::-webkit-scrollbar-track {
  background-color: #2b2b2b;
  border-radius: 3px;
}

.anime-item {
  position: relative;
}

.anime-item img {
  width: 100px;
  height: 150px;
  object-fit: cover;
  border-radius: 6px;
  transition: 0.5s;
}

.anime-item img:hover {
  width: 120px;
  height: 170px;
}

.anime-time {
  position: absolute;
  bottom: 4px;
  right: 4px;
  background: rgba(255, 0, 0, 0.7);
  color: white;
  font-size: 12px;
  padding: 2px 4px;
  border-radius: 4px;
}

.empty {
  color: #888;
  text-align: center;
}

.loader {
  color: white;
  text-align: center;
  margin: 10px 0;
}
</style>
