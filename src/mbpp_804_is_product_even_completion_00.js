//Write a function to check whether the product of numbers in an array is even or not.
function is_product_even(arr){
 
    let product = 1;
    for(let i = 0; i < arr.length; i++){
        product *= arr[i];
    }
    return product % 2 == 0;
}
