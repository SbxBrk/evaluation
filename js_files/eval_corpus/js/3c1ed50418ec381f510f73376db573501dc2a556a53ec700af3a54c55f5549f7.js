
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(65536);
FuzzerInjectionPoint(2);
new BigUint64Array(v2);
FuzzerInjectionPoint(3);