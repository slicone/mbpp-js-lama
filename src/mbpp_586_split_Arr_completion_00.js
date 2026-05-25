//Write a jsthon function to split an array at the nth eelment and add the first part to the end.
function split_Arr(l, n){
 
    let arr = l.split(' ');
    let firstPart = arr[0];
    let rest = arr.slice(1);
    return firstPart + rest.join(' ');
}
