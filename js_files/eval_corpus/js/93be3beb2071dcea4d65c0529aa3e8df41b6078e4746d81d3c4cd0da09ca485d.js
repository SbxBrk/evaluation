
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(4);
FuzzerInjectionPoint(2);
v3.indexOf(-0.0);
FuzzerInjectionPoint(3);