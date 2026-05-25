//Write a jsthon function to remove odd numbers from a given array.
function remove_odd(l){
 
    return l.filter((x,i,a)=>i in a && a[i]%2===0);
}