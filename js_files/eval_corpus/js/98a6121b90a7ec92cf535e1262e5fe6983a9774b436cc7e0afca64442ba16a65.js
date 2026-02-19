
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(6);
FuzzerInjectionPoint(2);
v3.includes(-9007199254740990n);
FuzzerInjectionPoint(3);