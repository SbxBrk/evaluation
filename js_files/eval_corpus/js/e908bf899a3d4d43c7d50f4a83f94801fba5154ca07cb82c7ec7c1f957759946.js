
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(65537);
FuzzerInjectionPoint(2);
v2.toLocaleTimeString(65537, v2);
FuzzerInjectionPoint(3);