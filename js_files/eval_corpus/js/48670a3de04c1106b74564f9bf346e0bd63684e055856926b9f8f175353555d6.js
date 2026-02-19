
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("-9223372036854775807").padEnd(128);
FuzzerInjectionPoint(2);
v2.at(v2);
FuzzerInjectionPoint(3);