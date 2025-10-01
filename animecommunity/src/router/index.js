import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import DetailsPage from "../views/DetailsPage.vue";
import FormPage from "@/views/FormPage.vue";
import ExplorePage from "@/views/ExplorePage.vue";
import CategoriePage from "@/views/CategoriePage.vue";
const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/details/:id",
    name: "Details",
    component: DetailsPage,
    props: true,
  },
  {
    path: "/search",
    name: "Explore",
    component: ExplorePage

  },
  {
    path: "/form",
    name: "Formulaire",
    component: FormPage,
  },
 {
  path: '/categorie/:genreId',
  name: 'CategoriePage',
  component: CategoriePage
}
 
  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
