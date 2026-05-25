//Write a function to create the next bigger number by rearranging the digits of a given number.
function rearrange_bigger(n){
 
    let str = n.toString();
    let arr = str.split('').map(Number);
    arr.sort((a,b)=>a-b);
    let result = arr.join('');
    return parseInt(result);
}
