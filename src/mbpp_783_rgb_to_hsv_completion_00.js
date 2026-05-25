//Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/
function rgb_to_hsv(r, g, b){
 // input parameters
    r = Math.max(0, Math.min(255, r)); // clamp values
    g = Math.max(0, Math.min(255, g)); // clamp values
    b = Math.max(0, Math.min(255, b)); // clamp values
    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);
    let delta = max - min;
    let h = 0;
    let s = 0;
    let v = max;
    if (delta == 0) {
        h = 0;
    } else if (max == r) {
        h = (60 * ((g - b) / delta) + 360) % 360;
    } else if (max == g) {
        h = (60 * ((b - r) / delta) + 120) % 360;
    } else {
        h = (60 * ((r - g) / delta) + 240) % 360;
    }
    s = delta / max;
    if (v == 0) {
        s = 0;
    }
    return [h, s, v];
}
