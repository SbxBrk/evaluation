
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = BigInt.asUintN(64, -4873n);
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(128);
FuzzerInjectionPoint(3);
v6.lastIndexOf(v3);
FuzzerInjectionPoint(4);