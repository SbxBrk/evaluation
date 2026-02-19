
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0];
FuzzerInjectionPoint(2);
const v3 = Array(57534);
FuzzerInjectionPoint(3);
v3.fill(v0);
FuzzerInjectionPoint(4);
JSON.stringify(v3);
FuzzerInjectionPoint(5);