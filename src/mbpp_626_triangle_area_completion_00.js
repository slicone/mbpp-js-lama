//Write a jsthon function to find the area of the largest triangle that can be inscribed in a semicircle with a given radius.
function triangle_area(r){
 //function to find the area of the largest triangle that can be inscribed in a semicircle with a given radius
    let max_area = 0;
    let max_base = 0;
    let max_height = 0;
    for(let i = 0; i < 360; i++){
        let base = 2*r*Math.sin(i/180*Math.PI);
        let height = Math.sqrt(Math.pow(base, 2) - Math.pow(r, 2));
        if(height > 0){
            let area = 0.5*base*height;
            if(area > max_area){
                max_area = area;
                max_base = base;
                max_height = height;
            }
        }
    }
    return max_area;
} //end of function