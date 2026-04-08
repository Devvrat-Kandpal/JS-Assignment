
let L = parseInt(prompt("Enter the value of L:"));
let R = parseInt(prompt("Enter the value of R:"));
let K = parseInt(prompt("Enter the value of K:"));

function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

function containsZero(num) {
    return num.toString().includes('0');
}

function sumOfDigits(num) {
    let sum = 0;
    let str = num.toString();
    for (let i = 0; i < str.length; i++) {
        sum += parseInt(str[i]);
    }
    return sum;
}

let count = 0;

for (let x = L; x <= R; x++) {
    if (x % K === 0 &&                          
        !containsZero(x) &&                      
        isPrime(sumOfDigits(x))) {             
        count++;
    }
}

alert("Count: " + count);