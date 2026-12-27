function twoNumberSum(array, targetSum) {
  // Write your code here.
  let leftIndex = 0
  let rightIndex = array.length-1
  let sum = 0
  let sortedArray = array.sort(function(a, b){return a - b})
  console.log(sortedArray)
  while(leftIndex < rightIndex) {
    sum = sortedArray[leftIndex] + sortedArray[rightIndex];
    if (sum === targetSum) {
      return [sortedArray[leftIndex], sortedArray[rightIndex]]
    }
    else if(sum < targetSum) {
      leftIndex++
    }else if(sum > targetSum) {
      rightIndex--
    } 
  }
  return []
}

// console.log(twoNumberSum([3, 5, -4, 8, 11, 1, -1, 6], 10))

console.log(twoNumberSum([15], 15))
