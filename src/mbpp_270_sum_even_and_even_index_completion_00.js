//Write a jsthon function to find the sum of even numbers at even positions of an array.
function sum_even_and_even_index(arr){
 
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        if(i % 2 === 0 && arr[i] % 2 === 0){
            sum += arr[i];
        }
    }
    return sum;
}
