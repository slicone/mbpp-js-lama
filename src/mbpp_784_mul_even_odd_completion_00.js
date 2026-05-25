//Write a function to find the product of first even and odd number of a given array.
function mul_even_odd(list1){
 
    let even = 0, odd = 0;
    for(let i = 0; i < list1.length; i++){
        if(list1[i] % 2 === 0){
            even++;
        } else {
            odd++;
        }
    }
    return even * odd;
}
