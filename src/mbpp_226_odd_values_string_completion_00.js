//Write a jsthon function to remove the characters which have odd index values of a given string.
function odd_values_string(str){
 
    var arr = str.split("");
    var new_arr = [];
    for(var i = 0; i < arr.length; i++){
        if(i%2 === 0){
            new_arr.push(arr[i]);
        }
    }
    return new_arr.join("");
}