//Write a jsthon function which takes an array of arrays, where each subarray has two elements, and returns an array of two arrays where the first array has the first element of each subarray and the second one has the second.
function merge(lst){
 
    return lst.map((x, i) => [x[0], x[1]]); 
}
