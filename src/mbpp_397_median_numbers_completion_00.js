//Write a function to find the median of three numbers.
function median_numbers(a, b, c){
 
    // Sort the numbers in ascending order
    var sorted_numbers = [a, b, c].sort(function(a, b) { return a - b; });
    // Calculate the median
    if (sorted_numbers.length % 2 == 0) {
        var median = (sorted_numbers[sorted_numbers.length/2 - 1] + sorted_numbers[sorted_numbers.length/2]) / 2;
        return median;
    } else {
        var median = sorted_numbers[Math.floor(sorted_numbers.length/2)];
        return median;
    }
}
