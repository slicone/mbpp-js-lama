//Write a jsthon function to calculate the product of the unique numbers in a given array.
function unique_product(list_data){
 
    // Convert the array to a set to remove duplicates
    let unique_numbers = new Set(list_data);
    // Initialize the product variable to 1
    let product = 1;
    // Iterate over the unique numbers
    for (let num of unique_numbers) {
        // Multiply the product by the current number
        product *= num;
    }
    // Return the product
    return product;
}
