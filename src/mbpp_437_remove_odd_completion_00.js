//Write a function to remove odd characters in a string.
function remove_odd(str1){
 
    var str2 = str1.split("");
    var arr = [];
    for(var i=0; i<str2.length; i++){
        if(str2[i] >= 0 && str2[i] <= 9){
            arr.push(str2[i]);
        }
    }
    var str3 = arr.join("");
    return str3;
}
