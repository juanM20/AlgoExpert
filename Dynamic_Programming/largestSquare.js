function largestSquare(matrix) {
    let rows = matrix.length;
    let columns = matrix[0].length;

    let dp = 
        new Array(rows).fill(0).map(() => 
            new Array(columns).fill(0));
    
    let maxSquareSize = 0;

    for(let i = 0; i < rows; i++) {
        for(let j = 0; j < columns; j++) {
            if(matrix[i][j] === '1') {
                
                if(i === 0 || j === 0) {
                    dp[i][j] = 1;
                }
                else {
                    let top = dp[i-1][j];
                    let left = dp[i][j-1];
                    let diagonal = dp[i-1][j-1];
                    dp[i][j] = Math.min(top,left,diagonal) + 1;
                }

                maxSquareSize = Math.max(maxSquareSize, dp[i][j]);
            }
        }
    }

    return maxSquareSize;
}