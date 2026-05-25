//Write a function to find the n'th star number.
function find_star_num(n){
 
    // Initialize a variable to store the sum of the first n natural numbers
    let sum = 0;
    // Initialize a variable to store the current number
    let current_num = 1;
    // Loop until we find the n'th star number
    while (true){
        // Add the current number to the sum
        sum += current_num;
        // If the sum is equal to n, return the current number
        if (sum === n){
            return current_num;
        }
        // If the sum is greater than n, break the loop
        else if (sum > n){
            break;
        }
        // Otherwise, increment the current number
        else{
            current_num++;
        }
    }
    // If the loop finishes without finding the n'th star number, return -1
    return -1;
}
