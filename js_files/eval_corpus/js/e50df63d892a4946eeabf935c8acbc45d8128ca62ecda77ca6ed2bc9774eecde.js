
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,-851215.5184341876,0.539875432130235,1000000000.0,1000000000.0,1000000000.0,-2.2250738585072014e-308,5.0,0.7976528039343387];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(v0);
FuzzerInjectionPoint(3);
v3.constructor = Float64Array;
FuzzerInjectionPoint(4);
v3.slice(v0);
FuzzerInjectionPoint(5);