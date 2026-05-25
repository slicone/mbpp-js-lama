//Write a function that takes in an array and element and checks whether all items in the array are equal to the given element.
function check_element(list, element){
 
    //Check if the list is empty
    if (list.length === 0) {
        return false;
    }
    //Check if the list only contains one element
    if (list.length === 1) {
        return list[0] === element;
    }
    //Check if all elements in the list are equal to the given element
    for (let i = 0; i < list.length; i++) {
        if (list[i] !== element) {
            return false;
        }
    }
    return true;
}
