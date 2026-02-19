
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = JSON.stringify(870912396);
FuzzerInjectionPoint(2);
JSON[v2];
FuzzerInjectionPoint(3);
JSON.stringify(v2);
FuzzerInjectionPoint(4);