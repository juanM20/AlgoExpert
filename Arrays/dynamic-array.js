

function dynamicArray(n, queries) {
    // Write your code here
    let lastAnswer = 0;
    let result = [];
    let  twoDimArr = [];
    
    for(let i = 0; i < n; i++) {
        twoDimArr.push([]);
    }


    for(let i = 0; i < queries.length; i++) {
        let query = queries[i];
        console.log(query);
        let type = query[0];
        let x = query[1];
        let y = query[2];
        

        let idx = (x ^ lastAnswer);
        console.log('idx: ', idx);

        if(type === 1) {   
            twoDimArr[idx % n ].push(y);
        } else if(type === 2) {
            console.log('Arr[idx]: ',twoDimArr[idx % n]);
            aux = twoDimArr[idx % n];
            lastAnswer = aux[y % aux.length];
            result.push(lastAnswer);
            console.log('lastAnswer: ', result);
        }

    }
    
    result.forEach(ans => console.log(ans));
}

dynamicArray(2, [[1, 0, 5], [1, 1, 7], [1, 0, 3], [2, 1, 0], [2, 1, 1]]);

