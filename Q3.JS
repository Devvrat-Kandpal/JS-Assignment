// Optimized version - fewer iterations

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

function isPalindrome(num) {
    let str = num.toString();
    let len = str.length;
    for (let i = 0; i < len / 2; i++) {
        if (str[i] !== str[len - 1 - i]) return false;
    }
    return true;
}

// Find first multiple of K that is >= N
let candidate = Math.ceil(N / K) * K;
let X = candidate - N;

// Check if candidate is palindrome
while (X <= 100000) {
    if (isPalindrome(candidate)) {
        alert(X);
        break;
    }
    candidate += K;
    X = candidate - N;
}

// If no solution found within bounds
if (X > 100000) {
    alert(-1);
}