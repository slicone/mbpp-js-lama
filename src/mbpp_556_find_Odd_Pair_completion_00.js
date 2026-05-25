//Write a jsthon function to count the number of pairs whose xor value is odd.
function find_Odd_Pair(A, N){
 
    let odd_count = 0;
    for(let i=0; i<N; i++){
        for(let j=i+1; j<N; j++){
            if((A[i] ^ A[j]) % 2 != 0){
                odd_count++;
            }
        }
    }
    return odd_count;
}
