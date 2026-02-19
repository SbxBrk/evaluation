
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(2552);
FuzzerInjectionPoint(2);
v2.sort();
FuzzerInjectionPoint(3);