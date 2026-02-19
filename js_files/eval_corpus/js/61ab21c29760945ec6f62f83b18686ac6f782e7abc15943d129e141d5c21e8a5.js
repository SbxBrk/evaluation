
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(2855);
FuzzerInjectionPoint(2);
v3.indexOf(-12n);
FuzzerInjectionPoint(3);