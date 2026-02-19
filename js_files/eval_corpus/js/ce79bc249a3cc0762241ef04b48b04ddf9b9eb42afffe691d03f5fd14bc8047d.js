
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 16n >> 16n;
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(6);
FuzzerInjectionPoint(3);
v4.includes(v1);
FuzzerInjectionPoint(4);