
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3[120] = Set;
FuzzerInjectionPoint(3);
JSON.stringify(v3, v3, 122);
FuzzerInjectionPoint(4);