
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(57534);
FuzzerInjectionPoint(2);
v2[83] = 57534;
FuzzerInjectionPoint(3);
JSON.stringify(v2, 268435456, 268435456);
FuzzerInjectionPoint(4);