function rotateLeft(d, arr) {
    // Write your code here
    let aux = 0;
    for(let i=0; i<d; i++) {
       aux = arr.shift();
       arr.push(aux);
    }
    
    return arr;
}

console.log(rotateLeft(4, [1, 2, 3, 4, 5]));