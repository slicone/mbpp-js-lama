//Write a function to find the closest smaller number than n.
function closest_num(N){
 
    let min = Number.MAX_SAFE_INTEGER;
    for (let i = 0; i < N; i++) {
        if (i < N - i) {
            min = i;
            break;
        }
    }
    return min;
}
