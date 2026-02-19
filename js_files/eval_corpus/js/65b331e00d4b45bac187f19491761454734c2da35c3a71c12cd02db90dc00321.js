
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(11);
FuzzerInjectionPoint(2);
v2.constructor = Float32Array;
FuzzerInjectionPoint(3);
v2.slice();
FuzzerInjectionPoint(4);