
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(4294967296);
FuzzerInjectionPoint(2);
v2.setHours(v2, 4294967296);
FuzzerInjectionPoint(3);