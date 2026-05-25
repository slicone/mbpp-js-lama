//Write a function that counts the number of pairs of integers in an array that xor to an even number.
function find_even_pair(A){
 //returns the number of pairs of integers in array A that xor to an even number
    let count = 0;
    for(let i = 0; i < A.length; i++){
        for(let j = i + 1; j < A.length; j++){
            if((A[i] ^ A[j]) % 2 == 0){
                count++;
            }
        }
    }
    return count;
} //end of function