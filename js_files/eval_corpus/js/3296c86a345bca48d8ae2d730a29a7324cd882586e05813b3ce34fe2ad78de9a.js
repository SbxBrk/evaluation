
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(2);
v3[-9223372036854775808n] &= 0;
FuzzerInjectionPoint(3);