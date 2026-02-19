
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(129);
FuzzerInjectionPoint(2);
v3.includes(127);
FuzzerInjectionPoint(3);