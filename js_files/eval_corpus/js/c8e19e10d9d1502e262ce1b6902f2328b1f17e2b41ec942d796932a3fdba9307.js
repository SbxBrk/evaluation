
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(1000);
FuzzerInjectionPoint(2);
new Set(v3);
FuzzerInjectionPoint(3);