//Write a function to find whether all the given arrays have equal length or not.
function get_equal(Input){
 
    if(Input.length==0){
        return false;
    }
    for(var i=0;i<Input.length;i++){
        if(Input[i].length!=Input[0].length){
            return false;
        }
    }
    return true;
}
