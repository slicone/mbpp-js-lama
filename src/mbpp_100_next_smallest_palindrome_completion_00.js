//Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
function next_smallest_palindrome(num){
 
    // Convert the number to a string to easily check for palindrome
    var num_str = num.toString();
    // Initialize the smallest palindrome to the number itself
    var smallest_palindrome = num;
    // Loop until we find a palindrome
    while (true){
        // Check if the number is a palindrome
        if (is_palindrome(num_str)){
            // If it is, return it
            return num;
        }
        // If not, increment the number and try again
        num += 1;
        smallest_palindrome = num;
    }
}
