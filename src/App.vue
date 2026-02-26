<script setup>
import { computed } from "vue";
import { RouterLink, RouterView } from "vue-router";
import { useRoute } from "vue-router";
import { selectionState } from "./selectionState";

const route = useRoute();

// Computed que determina si el enlace a Fight Arena debe estar activo.
// Solo devuelve true cuando estamos en la vista de selección Y hay exactamente 2 personajes seleccionados.
const canOpenFightArena = computed(() => {
  return route.name === "characterselection" && selectionState.selectedCount === 2;
});
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/charactercreation" class="nav-link">Creation</RouterLink>
      <RouterLink to="/" class="nav-link">Selection</RouterLink>
      <!-- Si canOpenFightArena es true, muestra un RouterLink funcional que permite navegar a Fight Arena -->
      <RouterLink v-if="canOpenFightArena" to="/fightarena" class="nav-link">Fight Arena</RouterLink>
      <!-- Si no, muestra un <span> deshabilitado visualmente que no permite la navegación -->
      <span v-else class="nav-link disabled-link">Fight Arena</span>
    </nav>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  font-family: Arial, Helvetica, sans-serif;
  width: 100%;
  background: #1a1a2e;
  display: flex;
  justify-content: center;
  border-bottom: 2px solid #fcd64d;
  position: sticky;
  top: 0;
  z-index: 100;
}

nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  flex-wrap: wrap;
}

.nav-link {
  color: #b0b0c0;
  text-decoration: none;
  padding: 14px 8px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.nav-link:hover {
  color: #fcd64d;
}

.nav-link.router-link-exact-active {
  color: #fcd64d;
}

.disabled-link {
  color: #4a4a5a;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  nav {
    gap: 16px;
  }

  .nav-link {
    padding: 10px 6px;
    font-size: 0.8rem;
  }
}
</style>
