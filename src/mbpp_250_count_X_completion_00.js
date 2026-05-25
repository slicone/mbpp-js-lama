//Write a jsthon function that takes in an array and an element and counts the occcurences of the element in the array.
function count_X(tup, x){
 
    return tup.filter(function(item){return item==x}).length;
}
