
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(41);
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4, Int16Array, 2);
FuzzerInjectionPoint(3);
v6.lastIndexOf(41);
FuzzerInjectionPoint(4);