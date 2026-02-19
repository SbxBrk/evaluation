
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [254864.5602416729,5.0,-8.028436036468524e+307];
FuzzerInjectionPoint(2);
const v3 = new Float64Array(11);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.constructor = Float32Array;
FuzzerInjectionPoint(5);
v3.slice();
FuzzerInjectionPoint(6);