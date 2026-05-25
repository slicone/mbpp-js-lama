//Write a jsthon function to return the negative numbers in an array.
function neg_nos(list1){
 
    return list1.filter(function(item){return item<0;});
}