//Write a function to sort the given array by using shell sort.
function shell_sort(my_list){
 
    let gap = my_list.length / 2;
    while (gap > 0) {
        for (let i = gap; i < my_list.length; i++) {
            let temp = my_list[i];
            let j = i;
            while (j >= gap && my_list[j - gap] > temp) {
                my_list[j] = my_list[j - gap];
                j -= gap;
            }
            my_list[j] = temp;
        }
        gap = gap / 2;
    }
    return my_list;
}
