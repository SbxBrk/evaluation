
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(2997);
FuzzerInjectionPoint(2);
v3.indexOf(1073741824n);
FuzzerInjectionPoint(3);