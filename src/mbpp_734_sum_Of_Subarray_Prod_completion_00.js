//Write a jsthon function to find sum of products of all possible subarrays of a given array. https://www.geeksforgeeks.org/sum-of-products-of-all-possible-subarrays/
function sum_Of_Subarray_Prod(arr){
 
    let n = arr.length;
    let sum = 0;
    for(let i = 0; i < n; i++){
        let prod = 1;
        for(let j = i; j < n; j++){
            prod *= arr[j];
            sum += prod;
        }
    }
    return sum;
}
