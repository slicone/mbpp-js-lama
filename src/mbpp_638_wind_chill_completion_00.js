//Write a function to calculate the wind chill index rounded to the next integer given the wind velocity in km/h and a temperature in celsius.
function wind_chill(v, t){
 
    //wind chill formula: 
    //   WCI = 35.74 + 0.6215 * V + 0.3965 * T - 0.56 * V^2 - 13.12 * V * T + 0.3965 * T^2
    var WCI = 35.74 + 0.6215 * v + 0.3965 * t - 0.56 * v**2 - 13.12 * v * t + 0.3965 * t**2;
    return Math.round(WCI);
}
