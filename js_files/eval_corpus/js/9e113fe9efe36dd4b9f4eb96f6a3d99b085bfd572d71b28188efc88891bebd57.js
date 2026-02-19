
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(4);
v6.set(v5);
FuzzerInjectionPoint(5);