
function fibonacci(n) {

    if(n === 0 || n === 1) {
        return true;
    }

    let sum = 0;
    let a = 0;
    let b = 1;
    while(sum < n ) {
        sum = a + b;
        console.log('sum: ', sum, 'a: ', a, 'b: ', b);
        a = b;
        b = sum;
        
        if(sum === n) return true;
        if(sum > n) return false;
    
    }
    return sum;
}

console.log(fibonacci(22));

