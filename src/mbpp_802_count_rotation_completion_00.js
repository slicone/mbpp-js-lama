//Write a jsthon function to count the number of rotations required to generate a sorted array. https://www.geeksforgeeks.org/count-of-rotations-required-to-generate-a-sorted-array/
function count_rotation(arr){
 
    let n = arr.length;
    let count = 0;
    for(let i = 0; i < n; i++){
        if(arr[i] > arr[i+1]){
            count++;
        }
    }
    return count;
}