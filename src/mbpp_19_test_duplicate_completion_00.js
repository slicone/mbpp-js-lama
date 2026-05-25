//Write a function to find whether a given array of integers contains any duplicate element.
function test_duplicate(arraynums){
 
    for(var i=0; i<arraynums.length-1; i++){
        if(arraynums[i] === arraynums[i+1]){
            return true;
        }
    }
    return false;
}
