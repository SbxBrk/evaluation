
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(9);
FuzzerInjectionPoint(3);
v1[v4];
FuzzerInjectionPoint(4);