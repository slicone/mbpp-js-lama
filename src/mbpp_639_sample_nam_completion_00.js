//Write a function to sum the length of the names of a given array of names after removing the names that start with a lowercase letter.
function sample_nam(sample_names){
 
    // Initialize the sum to 0
    let sum = 0;
    // Loop through each name in the array
    for (let name of sample_names){
        // Check if the name starts with a lowercase letter
        if (name[0].toLowerCase() !== 'a' && name[0].toLowerCase() !== 'b'){
            // Add the length of the name to the sum
            sum += name.length;
        }
    }
    // Return the sum
    return sum;
}
