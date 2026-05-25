//Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.
function get_total_number_of_sequences(m, n){
 
    if (n === 1) {
        return 1;
    }
    if (n === 2) {
        return 2;
    }
    if (m === 1) {
        return 0;
    }
    if (m === 2) {
        return 2;
    }
    let total = 0;
    for (let i = 1; i < n; i++) {
        let current = Math.floor((m - 1) / (i + 1));
        total += current;
    }
    return total;
}
