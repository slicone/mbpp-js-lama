//Write a function to find the difference of the first even and first odd number of a given array.
function diff_even_odd(list1){
 
    let even = 0;
    let odd = 0;
    for(let i = 0; i < list1.length; i++){
        if(list1[i] % 2 == 0){
            even++;
        }else{
            odd++;
        }
    }
    return even - odd;
}
