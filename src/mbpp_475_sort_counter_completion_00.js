//Write a function to sort an object by value.
function sort_counter(dict1){
 
    return Object.keys(dict1).sort().reduce((obj, key) => {
        obj[key] = dict1[key];
        return obj;
    }, {});
}
