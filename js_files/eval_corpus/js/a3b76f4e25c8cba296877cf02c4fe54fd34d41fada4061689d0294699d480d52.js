
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(Float64Array);
FuzzerInjectionPoint(2);
v3.constructor = Int8Array;
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);