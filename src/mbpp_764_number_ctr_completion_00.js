//Write a jsthon function to count number of digits in a given string.
function number_ctr(str){
 
    return str.split('').reduce((acc, curr) => acc + curr.length, 0); 
}
