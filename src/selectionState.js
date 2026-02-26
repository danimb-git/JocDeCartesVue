import { reactive } from 'vue'

// Estado global reactivo compartido entre CharacterSelectionView y App.vue.
// Permite que App.vue sepa cuántos personajes hay seleccionados para
// habilitar o deshabilitar el acceso a la Fight Arena.
export const selectionState = reactive({
  selectedCount: 0,   // Número de personajes seleccionados (0, 1 o 2)
  selectedPokemons: [] // Array con los datos de los personajes seleccionados
})
