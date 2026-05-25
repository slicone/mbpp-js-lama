//Write a function to merge three dictionaries into a single object.
function merge_dictionaries_three(dict1, dict2, dict3){
 
    let merged = {...dict1, ...dict2, ...dict3}; 
    return merged; 
}
