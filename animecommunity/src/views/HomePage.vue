<template>
  <div class="app">
    <MainNavbar />

    <h1>Anime of the moment</h1>

 


   
  </div>
</template>

<script setup>





</script>

<style scoped>
.app {
  max-width: 900px;
  margin: auto;
  font-family: Arial, sans-serif;
  text-align: center;
  padding: 2rem;
}

.search-input {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin: 1rem 0;
  width: 80%;
  max-width: 400px;
}

.loading {
  margin-top: 1rem;
  color: #666;
}

.error {
  margin-top: 1rem;
  color: red;
}

.results {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  margin-top: 2rem;
}

.card {
  background: #f4f4f4;
  color: #333;
  border-radius: 12px;
  padding: 10px;
  width: 200px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.card img {
  max-width: 100%;
  border-radius: 8px;
}
</style>
