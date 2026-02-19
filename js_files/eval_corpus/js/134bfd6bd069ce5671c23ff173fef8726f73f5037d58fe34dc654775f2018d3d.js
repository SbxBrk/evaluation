
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(459);
FuzzerInjectionPoint(2);
Array.from(v2);
FuzzerInjectionPoint(3);