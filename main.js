//console.log('Mäng algas');

//const playername = 'player';

//console.log(playername);

let playerX = 4;
let playerY = 3;

const map = [
"##########",
"#T#......#",
"#.#.####.#",
"#.#...#T.#",
"#.#.#.####",
"#...#...T#",
"##########"
];



console.log("Esimene aare " + map[1][1])

const board = document.getElementById('board');
board.style.gridTemplateColumns = "repeat("+map[0].length + ", 48px)";
for (let y = 0; y < map.length; y++) {
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        const cell = document.createElement('div');
        cell.className = 'cell';
        board.appendChild(cell);
        if (tile === '#') {
            cell.classList.add('wall');
        }
        if (tile === 'T') {
            cell.textContent = '💰';
        }
        if (x === playerX && y === playerY) {
            cell.textContent = '😎';
        }   

        board.appendChild(cell);
    }
}