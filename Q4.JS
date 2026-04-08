
let base = parseInt(prompt("Enter base fare:"));
let distance = parseInt(prompt("Enter distance (km):"));
let minutesLate = parseInt(prompt("Enter minutes late:"));
let seed = parseInt(prompt("Enter seed (0-9):"));

let fare = base + 7 * distance;

if (minutesLate > 15) {
    fare = fare + 20;
}

if (distance > 10) {
    fare = fare + Math.floor(0.10 * fare);
}

if (seed % 2 !== 0) {
    fare = fare - seed;
} else {
    fare = fare + seed;
}

fare = Math.ceil(fare / 5) * 5;

alert(fare);