/* DM3008 Generative Art — Week 6: Autonomous Agents
 * Project: Bloom
 * Author: Leah Chakola, 2026
 *
 * Game of Life where yellow dots grow outward from the centre in
 * mirrored, flower-like patterns. Cells are planted symmetrically, and
 * since the rules treat all sides the same, the pattern stays symmetric
 * as it grows.
 * Each cell keeps track of its age: new cells are small and pale,
 * older cells get bigger and more golden.
 *
 * Click/drag to plant cells, press R for a new pattern.
 *
 * Changes from the template:
 * - Square canvas, pattern starts from a small seed in the centre
 * - Cells are planted with 4-way mirror symmetry
 * - Cells store their age instead of just 1 or 0
 * - Age controls the dot size and colour
 * - Yellow dots on a dark green background
 * - Clicking plants cells instead of toggling them, R resets
 *
 * Based on the Week 6 Game of Life template by Ashley Hi (2026).
 */

const CELL = 10;
let cols, rows, grid;

function setup() {
  createCanvas(600, 600);
  cols = floor(width / CELL);
  rows = floor(height / CELL);
  newFlower();
}

function makeGrid() {
  const g = new Array(cols);
  for (let x = 0; x < cols; x++) g[x] = new Array(rows).fill(0);
  return g;
}

// plant a cell and its mirror copies (left/right and top/bottom)
function plant(x, y) {
  if (x < 0 || y < 0 || x >= cols || y >= rows) return;
  grid[x][y] = 1;
  grid[cols - 1 - x][y] = 1;
  grid[x][rows - 1 - y] = 1;
  grid[cols - 1 - x][rows - 1 - y] = 1;
}

// clear the grid and scatter a few random cells near the centre
function newFlower() {
  grid = makeGrid();
  const c = floor(cols / 2);
  for (let x = c - 6; x < c; x++)
    for (let y = c - 6; y < c; y++) if (random() < 0.4) plant(x, y);
}

function countNeighbors(x, y) {
  let n = 0;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      if (dx === 0 && dy === 0) continue;
      const nx = (x + dx + cols) % cols;
      const ny = (y + dy + rows) % rows;
      if (grid[nx][ny] > 0) n++;
    }
  }
  return n;
}

function stepGrid() {
  const next = makeGrid();
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      const n = countNeighbors(x, y);
      const age = grid[x][y];
      if (age > 0 && (n === 2 || n === 3)) next[x][y] = age + 1; // survives, gets older
      else if (age === 0 && n === 3) next[x][y] = 1; // new cell
    }
  }
  grid = next;
}

function draw() {
  background(20, 45, 30);
  if (frameCount % 6 === 0) stepGrid();

  noStroke();
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      const age = min(grid[x][y], 10);
      if (age > 0) {
        // older cells = bigger and more golden
        fill(255, map(age, 1, 10, 240, 190), map(age, 1, 10, 150, 40));
        circle(x * CELL + CELL / 2, y * CELL + CELL / 2, map(age, 1, 10, 3, CELL * 0.9));
      }
    }
  }
}

function mousePressed() {
  plant(floor(mouseX / CELL), floor(mouseY / CELL));
}

function mouseDragged() {
  plant(floor(mouseX / CELL), floor(mouseY / CELL));
}

function keyPressed() {
  if (key === "r" || key === "R") newFlower();
}