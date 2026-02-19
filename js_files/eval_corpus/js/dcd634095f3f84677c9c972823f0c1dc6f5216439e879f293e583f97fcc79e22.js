
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(4096);
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(v2);
FuzzerInjectionPoint(3);
v4.toSorted();
FuzzerInjectionPoint(4);