
function matchingStrings(stringList, queries) {
    // Write your code here
    let result_array = [];
    for(let i = 0; i < queries.length; i++) {
        let count = 0;
        stringList.forEach(element => {
            if(element === queries[i]) {
                count++;
            }
        });
        result_array.push(count);
    }

    return result_array;
}

console.log(matchingStrings(['ab','ab','abc'],['ab','abc','bc']));
