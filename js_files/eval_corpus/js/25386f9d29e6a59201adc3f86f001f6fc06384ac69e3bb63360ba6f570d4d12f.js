
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
v2.setDate(128);
FuzzerInjectionPoint(3);
v2.setFullYear(128, 128, 128);
FuzzerInjectionPoint(4);