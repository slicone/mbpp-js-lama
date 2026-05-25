//Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format.
function change_date_format(dt){
 
    var date = new Date(dt);
    var dd = date.getDate();
    var mm = date.getMonth() + 1;
    var yyyy = date.getFullYear();
    return dd + "-" + mm + "-" + yyyy;
}
