
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1557);
FuzzerInjectionPoint(2);
BigInt64Array.from(v2);
FuzzerInjectionPoint(3);