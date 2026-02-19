
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(11);
FuzzerInjectionPoint(2);
v3.constructor = Float32Array;
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);