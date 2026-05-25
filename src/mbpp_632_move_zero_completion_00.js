//Write a jsthon function to move all zeroes to the end of the given array.
function move_zero(num_list){
 
    // Initialize an empty array to store non-zero elements
    let non_zero_list = [];
    // Initialize an empty array to store zeroes
    let zero_list = [];
    // Iterate through the given array
    for(let i = 0; i < num_list.length; i++){
        // If the current element is not zero, add it to the non_zero_list
        if(num_list[i] !== 0){
            non_zero_list.push(num_list[i]);
        }
        // If the current element is zero, add it to the zero_list
        else{
            zero_list.push(num_list[i]);
        }
    }
    // Combine the non_zero_list and zero_list to get the final result
    return non_zero_list.concat(zero_list);
}
