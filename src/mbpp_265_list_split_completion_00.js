//Write a function that takes in an array and an integer n and splits an array for every nth element, returning an array of the resulting arrays.
function list_split(S, step){
 
    var result = [];
    for(var i = 0; i < S.length; i += step){
        result.push(S.slice(i, i + step));
    }
    return result;
} 
