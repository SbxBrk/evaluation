
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(v2);
FuzzerInjectionPoint(3);
v5.constructor = Float64Array;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);