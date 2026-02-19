
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
const v3 = Array(17601);
FuzzerInjectionPoint(3);
v3[5195] = v1;
FuzzerInjectionPoint(4);
JSON.stringify(v3);
FuzzerInjectionPoint(5);