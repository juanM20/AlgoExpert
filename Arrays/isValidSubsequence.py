
def isValidSubsequence(array, sequence):
    # Write your code here.
    j = 0
    for i in range(len(array)):
        if(array[i] == sequence[j]):
            j += 1

    if j == len(sequence):
       return True
    else:
        return False
        
pass


print(isValidSubsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]))