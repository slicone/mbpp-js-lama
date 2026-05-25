//The input is given as - an object with a student name as a key and an array of float (student_height, student_weight) as a value, - minimal height, - minimal weight. Write a function to filter students that have height and weight above the minimum.
function filter_data(students, h, w){
 
    // Filter the students array to include only the students with height and weight above the minimum
    return students.filter(function(student) {
        return student.height > h && student.weight > w;
    });
}
