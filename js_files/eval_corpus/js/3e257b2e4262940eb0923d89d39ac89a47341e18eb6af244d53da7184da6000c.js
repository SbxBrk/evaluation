
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(4);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(1024);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);