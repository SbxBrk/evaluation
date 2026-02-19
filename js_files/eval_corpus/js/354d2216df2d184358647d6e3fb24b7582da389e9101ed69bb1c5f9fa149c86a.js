
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(2);
const v3 = [2.0];
FuzzerInjectionPoint(3);
const v5 = new Uint32Array(v2);
FuzzerInjectionPoint(4);
v5.set(v3);
FuzzerInjectionPoint(5);