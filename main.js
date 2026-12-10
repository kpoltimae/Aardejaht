console.log('Mäng algas');

const playername = 'player';

console.log(playername);

let playerX = 2;
let playerY = 0;

const map = [
"##########",
"#T#......#",
"#.#.####.#",
"#.#...#..#",
"#.#.#.####",
"#...#....#",
"##########"
];

console.log("Esimene aare " + map[1][1])

for (let y = 0; y < map.length; y++) {
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        console.log("X = " + x + ", Y = " + y + " on: " + tile);
    }
}