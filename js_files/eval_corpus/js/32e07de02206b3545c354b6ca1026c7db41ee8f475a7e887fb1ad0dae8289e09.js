
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(451);
FuzzerInjectionPoint(2);
v3.lastIndexOf(256n);
FuzzerInjectionPoint(3);