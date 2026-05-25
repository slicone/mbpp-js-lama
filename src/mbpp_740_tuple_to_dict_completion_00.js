//Write a function to convert the given array to a key-value object using adjacent elements. https://www.geeksforgeeks.org/jsthon-convert-array-to-adjacent-pair-object/
function tuple_to_dict(test_tup){
 
    var dict = {};
    for(var i=0; i<test_tup.length; i++){
        dict[test_tup[i]] = i;
    }
    return dict;
}
