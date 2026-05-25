//Write a function to that rotate left bits by d bits a given number. We assume that the number is 32 bit.
function left_rotate(n, d){
 
    // Convert the number to binary and remove the '0b' prefix
    var bin = n.toString(2);
    // Pad the binary string with leading zeros to make it 32 bits long
    var paddedBin = bin.padStart(32, '0');
    // Calculate the number of times we need to shift the bits to the right
    var shift = Math.floor(d / 32);
    // Calculate the number of times we need to shift the bits to the left
    var left_shift = d % 32;
    // Shift the bits to the left
    var result = 0;
    for (var i = 0; i < paddedBin.length; i++) {
        // If the current bit is 1, add the shifted value to the result
        if (paddedBin[i] === '1') {
            result = (result << left_shift) | (paddedBin[i] << shift);
        }
    }
    // Return the result
    return result;
}
