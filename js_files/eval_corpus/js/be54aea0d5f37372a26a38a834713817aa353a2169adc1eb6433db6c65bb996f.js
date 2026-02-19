
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(257);
FuzzerInjectionPoint(2);
v3.lastIndexOf(10);
FuzzerInjectionPoint(3);