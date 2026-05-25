//Write a jsthon function to toggle bits of the number except the first and the last bit. https://www.geeksforgeeks.org/toggle-bits-number-expect-first-last-bits/
function toggle_middle_bits(n){
 
    let result = 0;
    while(n>0){
        let remainder = n%2;
        result = result | (remainder<<1);
        n = Math.floor(n/2);
    }
    return result;
}
