// The ingredients, listed from the bottom of the burger to the top.
// `category` matches the input name of the step that offers it.
const FLAT = -Math.PI / 2;
const path = (file) => `assets/models/web/${file}.glb`;

export const INGREDIENTS = [
  { id: 'Bottom bun', category: 'bun', url: path('bottom-bun'), size: 2, tilt: FLAT },
  { id: 'Lettuce', category: 'toppings', url: path('lettuce'), size: 2.15 },
  { id: 'Crispy chicken', category: 'crunch', url: path('crunch'), size: 1.95 },
  { id: 'Sauce', category: 'sauce', url: path('sauce'), size: 1.7, tilt: FLAT },
  { id: 'Top bun', category: 'toppings', url: path('top-bun'), size: 2 },
];

export const FULL_BURGER = { url: path('burger'), size: 2.2 };
