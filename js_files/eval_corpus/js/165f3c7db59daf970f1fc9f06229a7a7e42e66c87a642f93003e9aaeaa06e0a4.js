
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint8Array.length;
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(9);
FuzzerInjectionPoint(3);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(4);
v6.indexOf(v1);
FuzzerInjectionPoint(5);