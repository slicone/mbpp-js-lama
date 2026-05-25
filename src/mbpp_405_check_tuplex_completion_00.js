//Write a function to check whether an element exists within an array.
function check_tuplex(tuplex, tuple1){
 
    //Check if tuplex is an array
    if (Array.isArray(tuplex)) {
        //Check if tuple1 is a tuple
        if (Array.isArray(tuple1)) {
            //Check if tuple1 is equal to tuplex
            if (tuplex === tuple1) {
                return true;
            } else {
                return false;
            }
        } else {
            //Check if tuplex is equal to tuple1
            if (tuplex === tuple1) {
                return true;
            } else {
                return false;
            }
        }
    } else {
        //Check if tuplex is equal to tuple1
        if (tuplex === tuple1) {
            return true;
        } else {
            return false;
        }
    }
}
