//Write a function to remove arrays from the given array.
function remove_nested(test_tup){
 
    if(Array.isArray(test_tup)){
        return test_tup.filter(function(item){return !Array.isArray(item)});
    }else{
        return test_tup;
    }
}
