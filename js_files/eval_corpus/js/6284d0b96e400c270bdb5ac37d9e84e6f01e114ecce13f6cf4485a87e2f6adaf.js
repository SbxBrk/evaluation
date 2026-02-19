
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(237);
FuzzerInjectionPoint(2);
v3.constructor = Float64Array;
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);