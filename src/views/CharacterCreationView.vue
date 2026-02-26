<script setup>
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";
// Importa el catálogo completo de movimientos desde el JSON local (cada movimiento tiene id, name, accuracy, power, type)
import movesCatalog from "../data/moves.json";

// Número fijo de slots de movimientos que puede tener un personaje
const MOVE_SLOT_COUNT = 4;
const API_URL = "https://retoolapi.dev/LaiHmW/data";
const router = useRouter();

const pokemonTypes = [
  "Normal",
  "Fire",
  "Water",
  "Electric",
  "Grass",
  "Ice",
  "Fighting",
  "Poison",
  "Ground",
  "Flying",
  "Psychic",
  "Bug",
  "Rock",
  "Ghost",
  "Dragon",
  "Dark",
  "Steel",
  "Fairy",
];

const pokemonForm = reactive({
  name: "",
  primaryType: "",
  secondaryType: "",
  sprite: "",
  attack: null,
  defense: null,
  hp: null,
  speed: null,
});

// Array de 4 posiciones que almacena el ID del movimiento asignado a cada slot (null = vacío)
const moveSlots = ref(Array.from({ length: MOVE_SLOT_COUNT }, () => null));
// Índice del slot que tiene el <select> desplegado actualmente (null = ninguno abierto)
const activeMoveSlotIndex = ref(null);

const secondaryTypeOptions = computed(() => {
  if (!pokemonForm.primaryType) {
    return pokemonTypes;
  }

  return pokemonTypes.filter((type) => type !== pokemonForm.primaryType);
});

// Computed que transforma los IDs de moveSlots en objetos movimiento completos del catálogo.
// Filtra los slots vacíos (null). Se usa al enviar el formulario para obtener los nombres.
const selectedMoves = computed(() => {
  return moveSlots.value
    .map((moveId) => movesCatalog.find((move) => move.id === moveId))
    .filter(Boolean);
});

const cardStyle = computed(() => {
  if (pokemonForm.primaryType) {
    const typeLower = pokemonForm.primaryType.toLowerCase();
    return {
      backgroundImage: `var(--type-${typeLower}-color, var(--type-normal-color))`,
    };
  }
  return {
    background: '#ffffff',
  };
});

// Abre el <select> del slot clicado guardando su índice en activeMoveSlotIndex.
// Esto hace que el v-if del template muestre el desplegable solo para ese slot.
const openMoveSelector = (slotIndex) => {
  activeMoveSlotIndex.value = slotIndex;
};

// Asigna el movimiento elegido al slot correspondiente.
// Convierte el valor del <select> (string) a número y lo guarda en moveSlots.
// Si el usuario elige la opción vacía, pone null. Luego cierra el selector.
const setSlotMove = (slotIndex, moveIdValue) => {
  moveSlots.value[slotIndex] = moveIdValue ? Number(moveIdValue) : null;
  activeMoveSlotIndex.value = null;
};

// Rellena los 4 slots con movimientos aleatorios del catálogo.
// Baraja una copia del catálogo, toma los primeros 4 y asigna sus IDs a moveSlots.
const randomMoves = () => {
  const shuffledMoves = [...movesCatalog].sort(() => Math.random() - 0.5);
  const randomSelection = shuffledMoves.slice(0, MOVE_SLOT_COUNT);

  moveSlots.value = randomSelection.map((move) => move.id);
  activeMoveSlotIndex.value = null;
};

const createPokemon = async () => {
  const types = [pokemonForm.primaryType];

  if (pokemonForm.secondaryType) {
    types.push(pokemonForm.secondaryType);
  }

  const payload = {
    name: pokemonForm.name,
    types: types.join(", "),
    sprite: pokemonForm.sprite,
    attack: pokemonForm.attack,
    defense: pokemonForm.defense,
    hp: pokemonForm.hp,
    speed: pokemonForm.speed,
    // Convierte los movimientos seleccionados a un string de nombres separados por comas para enviar a la API
    moves: selectedMoves.value.map((move) => move.name).join(", "),
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const createdPokemon = await response.json();
    console.log("Pokemon created in API:", createdPokemon);
    await router.push({ name: "characterselection" });
  } catch (error) {
    console.error("Error creating pokemon in API:", error);
  }
};
</script>

<template>
  <main class="character-creation">
    <h1>Create your Character</h1>

    <form class="card-form" :style="cardStyle" @submit.prevent="createPokemon">
      <!-- Name + HP -->
      <div class="card-row card-name-hp">
        <input
          id="name"
          v-model="pokemonForm.name"
          type="text"
          placeholder="Name"
          class="card-input card-name-input"
          required
        />
        <div class="card-hp-group">
          <input
            id="hp"
            v-model.number="pokemonForm.hp"
            type="number"
            min="1"
            placeholder="01"
            class="card-input card-hp-input"
            required
          />
          <span class="card-hp-label">HP</span>
        </div>
      </div>

      <!-- Image preview -->
      <div class="card-image-area">
        <img
          v-if="pokemonForm.sprite"
          :src="pokemonForm.sprite"
          alt="Pokemon sprite"
          class="card-image"
        />
        <div v-else class="card-image-placeholder"></div>
      </div>

      <!-- Sprite URL -->
      <input
        id="sprite"
        v-model="pokemonForm.sprite"
        type="url"
        placeholder="www.image.url"
        class="card-input card-sprite-input"
        required
      />

      <!-- Types -->
      <div class="card-row card-types-row">
        <span class="card-label">Type(s):</span>
        <select
          id="primaryType"
          v-model="pokemonForm.primaryType"
          class="card-input card-type-select"
          :class="{ 'select-placeholder': !pokemonForm.primaryType }"
          required
        >
          <option disabled hidden value="">Type 1</option>
          <option v-for="type in pokemonTypes" :key="type" :value="type">
            {{ type }}
          </option>
        </select>
        <select
          id="secondaryType"
          v-model="pokemonForm.secondaryType"
          class="card-input card-type-select"
          :class="{ 'select-placeholder': !pokemonForm.secondaryType }"
        >
          <option value="">Type 2</option>
          <option
            v-for="type in secondaryTypeOptions"
            :key="`secondary-${type}`"
            :value="type"
          >
            {{ type }}
          </option>
        </select>
      </div>

      <!-- Attack / Defense -->
      <div class="card-row card-attack-defense">
        <div class="card-stat-group">
          <span class="card-label">Attack:</span>
          <input
            id="attack"
            v-model.number="pokemonForm.attack"
            type="number"
            min="1"
            placeholder="01"
            class="card-input card-stat-input"
            required
          />
        </div>
        <div class="card-stat-group">
          <span class="card-label">Defense:</span>
          <input
            id="defense"
            v-model.number="pokemonForm.defense"
            type="number"
            min="1"
            placeholder="01"
            class="card-input card-stat-input"
            required
          />
        </div>
      </div>

      <!-- Speed -->
      <div class="card-row card-speed-row">
        <span class="card-label card-speed-label">Speed:</span>
        <input
          id="speed"
          v-model.number="pokemonForm.speed"
          type="number"
          min="1"
          placeholder="01"
          class="card-input card-stat-input"
          required
        />
      </div>

      <!-- Moves -->
      <div class="card-moves-container">
        <div class="card-moves-grid">
          <!-- Itera sobre los 4 slots de movimientos. Cada slot muestra un botón y, opcionalmente, un select -->
          <div
            v-for="(moveId, index) in moveSlots"
            :key="index"
            class="card-move-slot-item"
          >
            <!-- Botón del slot: muestra el nombre del movimiento o un placeholder. Al clicar, abre el selector -->
            <button
              type="button"
              class="card-input card-move-button"
              :class="{ 'select-placeholder': !moveId }"
              @click="openMoveSelector(index)"
            >
              {{
                moveId
                  ? movesCatalog.find((move) => move.id === moveId)?.name
                  : `Move ${index + 1}`
              }}
            </button>

            <!-- Select que solo se muestra cuando este slot es el activo (v-if).
                 Al cambiar la opción, llama a setSlotMove para guardar el movimiento y cerrar el selector -->
            <select
              v-if="activeMoveSlotIndex === index"
              class="card-move-select"
              :value="moveId ?? ''"
              @change="setSlotMove(index, $event.target.value)"
            >
              <option value="">Select a move</option>
              <option
                v-for="move in movesCatalog"
                :key="move.id"
                :value="move.id"
              >
                {{ move.name }} ({{ move.type }})
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Random moves -->
      <button type="button" class="card-random-button" @click="randomMoves">
        Random moves
      </button>
    </form>

    <!-- Create button outside card -->
    <button type="submit" class="card-create-button" form="" @click.prevent="createPokemon">
      Create Character
    </button>
  </main>
</template>

<style scoped>
:global(:root) {
  --type-normal-color: linear-gradient(135deg, #e4e4b8, #8a8a3a);
  --type-fire-color: linear-gradient(135deg, #ffd0a0, #c44a00);
  --type-water-color: linear-gradient(135deg, #b8d4ff, #274b9f);
  --type-electric-color: linear-gradient(135deg, #fff6a0, #c79b00);
  --type-grass-color: linear-gradient(135deg, #c6f7a0, #417a1f);
  --type-ice-color: linear-gradient(135deg, #e4fffd, #3d9f96);
  --type-fighting-color: linear-gradient(135deg, #ff8a7f, #7a130f);
  --type-poison-color: linear-gradient(135deg, #e9a4ec, #5c1c5a);
  --type-ground-color: linear-gradient(135deg, #ffe7ae, #9a7423);
  --type-flying-color: linear-gradient(135deg, #e4d6ff, #5531b3);
  --type-psychic-color: linear-gradient(135deg, #ffc0d8, #b0003d);
  --type-bug-color: linear-gradient(135deg, #e0f57a, #5e6e00);
  --type-rock-color: linear-gradient(135deg, #f0e38c, #6a5610);
  --type-ghost-color: linear-gradient(135deg, #c4a4f0, #3a214f);
  --type-dragon-color: linear-gradient(135deg, #c2a1ff, #2e0c9e);
  --type-dark-color: linear-gradient(135deg, #c79b7a, #4c3122);
  --type-steel-color: linear-gradient(135deg, #f4f4ff, #4e4e6a);
  --type-fairy-color: linear-gradient(135deg, #ffd2e8, #8a2556);
}

.character-creation {
  font-family: Arial, Helvetica, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  min-height: 100vh;
}

.character-creation h1 {
  margin-bottom: 1.5rem;
}

/* ---- Card form (mimics CharacterCard) ---- */
.card-form {
  display: flex;
  flex-direction: column;
  width: 420px;
  max-width: calc(100vw - 2rem);
  height: fit-content;
  min-height: 353px;
  align-items: center;
  gap: 10px;
  padding-top: 25px;
  padding-bottom: 20px;
  padding-left: 20px;
  padding-right: 20px;
  box-sizing: border-box;
  border-radius: 20px;
  border-color: #fcd64d;
  border-style: solid;
  border-width: 10px;
  box-shadow: 0 1px 10px rgba(0, 0, 0, 0.18);
}

/* ---- Generic helpers ---- */
.card-row {
  display: flex;
  width: 100%;
  align-items: center;
}

.card-label {
  font-size: 0.9rem;
  white-space: nowrap;
}

.card-input {
  font: inherit;
  font-size: 0.85rem;
  padding: 4px 8px;
  background: #e0e0e0;
  border: 2px solid #444;
  border-radius: 4px;
  outline: none;
}

.card-input:focus {
  border-color: #fcd64d;
  box-shadow: 0 0 4px rgba(252, 214, 77, 0.6);
}

/* ---- Name + HP row ---- */
.card-name-hp {
  justify-content: space-between;
  font-weight: bold;
  font-size: medium;
  gap: 8px;
}

.card-name-input {
  flex: 1;
  min-width: 0;
}

.card-hp-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-hp-input {
  width: 50px;
  text-align: center;
}

.card-hp-label {
  font-weight: bold;
  font-size: 1.1rem;
}

/* ---- Image area ---- */
.card-image-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: fit-content;
  border-color: #fcd64d;
  border-style: solid;
  border-width: 8px;
  background-color: rgba(252, 214, 77, 0.2);
}

.card-image {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.card-image-placeholder {
  width: 100%;
  min-height: 120px;
  background: repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0 0 / 20px 20px;
}

/* ---- Sprite URL ---- */
.card-sprite-input {
  width: 100%;
  text-align: center;
  font-size: 0.8rem;
}

/* ---- Types ---- */
.card-types-row {
  justify-content: center;
  gap: 8px;
}

.card-type-select {
  width: 85px;
  text-align: center;
  cursor: pointer;
}

/* ---- Attack / Defense ---- */
.card-attack-defense {
  display: flex;
  flex-direction: row;
  width: calc(100% - 20px);
  height: fit-content;
  justify-content: space-between;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 5px;
  padding-bottom: 5px;
  background-color: rgba(252, 214, 77, 0.8);
}

.card-stat-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-stat-input {
  width: 50px;
  text-align: center;
}

/* ---- Speed ---- */
.card-speed-row {
  justify-content: center;
  gap: 6px;
}

.card-speed-label {
  font-style: italic;
}

/* ---- Moves ---- */
.card-moves-container {
  width: 100%;
  border: 2px solid #444;
  border-radius: 6px;
  padding: 8px;
  background: rgba(255, 255, 255, 0.15);
}

.card-moves-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.card-move-slot-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-move-button {
  width: 100%;
  text-align: left;
  cursor: pointer;
  padding: 6px 8px;
}

.card-move-button:hover {
  background: #d0d0d0;
}

.card-move-select {
  font: inherit;
  font-size: 0.8rem;
  padding: 6px 8px;
  background: #e0e0e0;
  border: 2px solid #444;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
  width: 100%;
}

/* ---- Buttons ---- */
.card-random-button {
  font: inherit;
  font-size: 0.85rem;
  padding: 6px 16px;
  cursor: pointer;
  background: #e0e0e0;
  border: 2px solid #444;
  border-radius: 4px;
}

.card-random-button:hover {
  background: #d0d0d0;
}

.card-create-button {
  width: 420px;
  max-width: calc(100vw - 2rem);
  margin-top: 10px;
  box-sizing: border-box;
  font: inherit;
  font-weight: bold;
  padding: 10px;
  cursor: pointer;
  border-radius: 10px;
  background-color: #cbfaca;
  border: 5px solid #8fb78e;
  box-shadow: 0 1px 10px rgba(0, 0, 0, 0.18);
}

.card-create-button:hover {
  background-color: #99c598;
}

.card-create-button:active,
.card-random-button:active,
.card-move-button:active {
  transform: translateY(2px);
}

.select-placeholder {
  color: rgb(117, 117, 117);
}

.select-placeholder option {
  color: initial;
}

/* Hide number input spinners */
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

@media (max-width: 380px) {
  .card-form {
    padding-left: 14px;
    padding-right: 14px;
    border-width: 7px;
  }

  .card-input {
    font-size: 0.8rem;
    padding: 3px 6px;
  }

  .card-hp-input,
  .card-stat-input {
    width: 42px;
  }

  .card-label {
    font-size: 0.8rem;
  }

  .card-attack-defense {
    padding-left: 12px;
    padding-right: 12px;
  }
}
</style>
