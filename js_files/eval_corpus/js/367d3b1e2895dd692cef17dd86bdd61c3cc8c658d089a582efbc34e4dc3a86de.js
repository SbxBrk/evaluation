
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(v2);
FuzzerInjectionPoint(3);
v5.constructor = Float32Array;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);