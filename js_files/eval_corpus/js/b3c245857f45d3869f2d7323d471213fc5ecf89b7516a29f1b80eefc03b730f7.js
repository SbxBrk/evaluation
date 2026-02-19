
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(1728);
FuzzerInjectionPoint(2);
v3.fill(9223372036854775807);
FuzzerInjectionPoint(3);