
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
v5.constructor = Float64Array;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);