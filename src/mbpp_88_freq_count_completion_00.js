//Write a function to get the frequency of all the elements in an array, returned as an object.
function freq_count(list1){
 //function name should be descriptive
    var freq = {};
    list1.forEach(function(element){
        if(freq[element]) {
            freq[element]++;
        } else {
            freq[element] = 1;
        }
    });
    return freq;
}
