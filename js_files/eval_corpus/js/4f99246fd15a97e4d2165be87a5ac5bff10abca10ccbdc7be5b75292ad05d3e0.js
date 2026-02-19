
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(Int8Array);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(2938);
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(4);
v7.set(v2);
FuzzerInjectionPoint(5);