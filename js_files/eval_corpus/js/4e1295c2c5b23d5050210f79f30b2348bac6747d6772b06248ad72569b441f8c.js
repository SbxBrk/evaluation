
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(-1024);
FuzzerInjectionPoint(2);
v2.toLocaleDateString();
FuzzerInjectionPoint(3);