
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(17601);
FuzzerInjectionPoint(2);
v3[2598] = 2.2250738585072014e-308;
FuzzerInjectionPoint(3);
JSON.stringify(v3);
FuzzerInjectionPoint(4);