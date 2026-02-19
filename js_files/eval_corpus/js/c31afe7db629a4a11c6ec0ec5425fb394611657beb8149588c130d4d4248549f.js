
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(65537);
FuzzerInjectionPoint(2);
gc(Array);
FuzzerInjectionPoint(3);
v2.length %= ("boolean").length;
FuzzerInjectionPoint(4);