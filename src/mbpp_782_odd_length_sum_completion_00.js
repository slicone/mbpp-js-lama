//Write a jsthon function to find the sum of all odd length subarrays. https://www.geeksforgeeks.org/sum-of-all-odd-length-subarrays/
function odd_length_sum(arr){
 
    let n = arr.length;
    let sum = 0;
    for(let i = 0; i < n; i++){
        let length = 1;
        while(i + length < n && i + length < arr.length && arr[i + length] % 2 == 0){
            length++;
        }
        sum += arr[i] + arr[i + length];
    }
    return sum;
}
