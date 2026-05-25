//Write a function to check whether a given string is a decimal number with a precision of 2.
function is_decimal(num){
 
    // Check if the number is a string
    if (typeof num !== 'string') {
        return false;
    }
    // Check if the number is a decimal number
    if (!/^\d+(\.\d+)?$/.test(num)) {
        return false;
    }
    // Check if the number has a precision of 2
    if (num.length < 2) {
        return false;
    }
    // Check if the number has a decimal point
    if (num.indexOf('.') === -1) {
        return false;
    }
    // Check if the number has a precision of 2
    if (num.length - num.indexOf('.') - 1 > 2) {
        return false;
    }
    return true;
}
