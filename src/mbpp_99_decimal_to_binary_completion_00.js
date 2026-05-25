//Write a function to convert the given decimal number to its binary equivalent, represented as a string with no leading zeros.
function decimal_to_binary(n){
 
    let binary = "";
    while (n > 0) {
        binary = (n % 2).toString() + binary;
        n = Math.floor(n / 2);
    }
    return binary;
}
