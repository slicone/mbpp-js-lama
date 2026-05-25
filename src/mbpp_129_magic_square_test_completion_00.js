//Write a function to calculate whether the matrix is a magic square.
function magic_square_test(my_matrix){
 
    //Check if the matrix is a square matrix
    if(my_matrix.length !== my_matrix[0].length){
        return false;
    }
    //Check if the sum of each row is equal to the sum of each column
    for(let i = 0; i < my_matrix.length; i++){
        let row_sum = 0;
        let column_sum = 0;
        for(let j = 0; j < my_matrix[i].length; j++){
            row_sum += my_matrix[i][j];
            column_sum += my_matrix[j][i];
        }
        if(row_sum !== column_sum){
            return false;
        }
    }
    //Check if the sum of each diagonal is equal to the sum of the other diagonal
    let diagonal1 = [my_matrix[0][0], my_matrix[0][1], my_matrix[0][2]];
    let diagonal2 = [my_matrix[1][0], my_matrix[1][1], my_matrix[1][2]];
    for(let i = 0; i < 3; i++){
        if(diagonal1[i] !== diagonal2[i]){
            return false;
        }
    }
    return true;
}
