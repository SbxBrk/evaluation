
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(256);
FuzzerInjectionPoint(2);
v3[15] = -49207n;
FuzzerInjectionPoint(3);
v3.toSorted();
FuzzerInjectionPoint(4);