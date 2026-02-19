
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(125);
FuzzerInjectionPoint(2);
v3.indexOf(5);
FuzzerInjectionPoint(3);