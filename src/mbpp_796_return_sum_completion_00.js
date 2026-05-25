//Write function to find the sum of all items in the given object.
function return_sum(dict){
 
    let sum = 0;
    for(let key in dict){
        sum += dict[key];
    }
    return sum;
}
