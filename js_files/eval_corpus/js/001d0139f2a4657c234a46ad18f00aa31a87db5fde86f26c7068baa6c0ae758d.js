
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(5);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);