//Write a function takes as input two arrays [a_1,...,a_n], [b_1,...,b_n] and returns [a_1+b_1,...,a_n+b_n].
function sum_list(lst1, lst2){
 
    return lst1.map((x, i) => x + lst2[i]);
}
