//Write a function to find the nth decagonal number.
function is_num_decagonal(n){
 
    let num = 0;
    for (let i = 0; i < n; i++) {
        num += Math.pow(i, 2);
    }
    return num;
}
