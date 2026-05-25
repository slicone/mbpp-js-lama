//Write a function to find the number of elements that occurs before the array element in the given array.
function count_first_elements(test_tup){
 
    let count = 0;
    for(let i = 0; i < test_tup.length; i++){
        if(test_tup[i] < test_tup[0]){
            count++;
        }
    }
    return count;
}