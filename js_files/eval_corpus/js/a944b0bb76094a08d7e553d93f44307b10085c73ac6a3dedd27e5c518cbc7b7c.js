
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(128);
FuzzerInjectionPoint(2);
"L" | v3.join(9);
FuzzerInjectionPoint(3);