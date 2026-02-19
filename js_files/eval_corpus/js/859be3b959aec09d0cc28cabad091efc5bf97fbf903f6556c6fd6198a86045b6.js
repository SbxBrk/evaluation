
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(v2);
FuzzerInjectionPoint(3);
v5.lastIndexOf(256n);
FuzzerInjectionPoint(4);