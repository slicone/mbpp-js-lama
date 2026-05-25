//Write a jsthon function to count true booleans in the given array.
function count(lst){
 
    return lst.filter(function(item){return item===true}).length;
}