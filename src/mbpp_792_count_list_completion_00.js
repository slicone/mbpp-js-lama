//Write a jsthon function to count the number of arrays in a given number of arrays.
function count_list(input_list){
 
    //Check if the input is an array
    if(!Array.isArray(input_list)){ 
        throw new Error("Input is not an array"); 
    }
    //Count the number of arrays in the input list
    return input_list.length;
}
