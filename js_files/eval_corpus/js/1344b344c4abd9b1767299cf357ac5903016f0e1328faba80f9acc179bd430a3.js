
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(4096);
FuzzerInjectionPoint(2);
v2.fill(v2[142]);
FuzzerInjectionPoint(3);