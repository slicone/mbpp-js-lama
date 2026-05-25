//Write a jsthon function to find the product of the array multiplication modulo n.
function find_remainder(arr, n){
 
    let product = 1;
    for(let i = 0; i < arr.length; i++){
        product = (product * arr[i]) % n;
    }
    return product;
}
