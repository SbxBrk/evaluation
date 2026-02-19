
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new Int8Array();
FuzzerInjectionPoint(3);
v3.filter(v1.toReversed);
FuzzerInjectionPoint(4);