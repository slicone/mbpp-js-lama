//Write a function to find perfect squares between two given numbers.
function perfect_squares(a, b){
 
    var upper = Math.sqrt(b);
    var lower = Math.floor(Math.sqrt(a));
    var count = 0;
    for(var i = lower; i <= upper; i++){
        if(i*i >= a && i*i <= b){
            count++;
        }
    }
    return count;
}
