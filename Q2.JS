function roll_seed(){
    let N = parseInt(prompt("Enter a number"));
    let seed = parseInt(prompt("Enter the seed"));
    let current = N;  // Use a separate variable
    
    for(let i = 0; i < 3; i++){
        if(current % 2 == 0){
            current = current / 2 + seed;
        }
        else{
            current = current * 3 - seed;
        }
    }
    
    if(current >= 100 && current <= 999 && Math.floor(current/10)%10 == seed){
        alert("YES, " + current);
    }
    else{
        alert("NO, " + current);
    }
}