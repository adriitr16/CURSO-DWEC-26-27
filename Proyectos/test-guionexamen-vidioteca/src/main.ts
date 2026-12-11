import { createGameForm, createGameItem, createList, createResume, createSearchInput, createTitle, getElement } from "./components/dom";
import { initialGames } from "./services/games";
import type { AppState } from "./types/game";

const app = getElement("#app", HTMLDivElement);

//search
const search = createSearchInput();

//form
const form = createGameForm();

//lista
const list = createList();

//resume
// const resume = createResume();

//state
let state: AppState = {
  games: initialGames,
  search: ""
};


app.append(createTitle("Mis videojuegos", "h1"), search, form, list);

function render(): void {
  const text = state.search.trim().toLowerCase();

  const visible = state.games.filter(
    g => g.title.toLowerCase().includes(text) || g.platform.toLowerCase().includes(text));

  const items = visible.map(game => createGameItem(game, playedButton, deleteButton));

  list.replaceChildren(...items);
}

function playedButton(id: number): void {
  state = {
    ...state,
    games: state.games.map(g => g.id === id ? { ...g, played: !g.played } : g)
  };
  render();
}

function deleteButton(id: number): void {
  state = {
    ...state,
    games: state.games.filter(g => g.id !== id)
  };
  render();
}
