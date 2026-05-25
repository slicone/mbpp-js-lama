//Write a function that takes in an array and an element and inserts the element before each element in the array, and returns the resulting array.
function insert_element(list, element){
 
    let result = [];
    for (let i = 0; i < list.length; i++) {
        result.push(element);
        result.push(list[i]);
    }
    return result;
}
