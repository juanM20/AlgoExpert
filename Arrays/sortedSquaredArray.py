def sortedSquaredArray(array):
    # Write your code here.
    start = 0
    end = len(array) - 1
    result = [0 for i in range(len(array))]
    index = 0
    i = len(array) - 1
    while index < len(array) :

        start_squared = array[start] ** 2
        end_squared = array[end] ** 2
        print(start_squared, end_squared)
        if start_squared > end_squared:
            result[i] = start_squared
            start+=1
        elif end_squared > start_squared:
            result[i] = end_squared
            end-=1  
        elif end_squared == start_squared:

            if start == end:
                result[i] = start_squared
                break
            
            result[i] = start_squared
            i -=1
            result[i] = end_squared
            start+=1
            end-=1
            index+=1
        
        i-=1
        index+=1

    print(result)
    return result


#sortedSquaredArray([-3, -2, -1])
sortedSquaredArray([0, 0, 1, 1, 1, 4, 4, 9, 169, 361, 400, 2500])
