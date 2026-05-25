//Write a function to extract all the adjacent coordinates of the given coordinate array.
function get_coordinates(test_tup){
 
    var coordinates = test_tup;
    var coordinates_list = [];
    for(var i = 0; i < coordinates.length; i++){
        if(i == 0){
            coordinates_list.push(coordinates[i]);
        }
        else if(i == coordinates.length-1){
            coordinates_list.push(coordinates[i]);
        }
        else{
            coordinates_list.push(coordinates[i-1] + ',' + coordinates[i]);
        }
    }
    return coordinates_list;
}
