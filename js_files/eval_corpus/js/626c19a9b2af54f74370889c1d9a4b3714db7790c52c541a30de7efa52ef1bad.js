
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(5);
FuzzerInjectionPoint(2);
v3.includes(-48621n, 2778);
FuzzerInjectionPoint(3);