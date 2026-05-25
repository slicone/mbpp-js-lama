//Write a function to extract only the rear index element of each string in the given array.
function extract_rear(test_tuple){
 
    return test_tuple.map(function(item){ 
        return item.length - 1; 
    }); 
}
