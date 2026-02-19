
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(5);
FuzzerInjectionPoint(2);
v3.lastIndexOf(1073741824);
FuzzerInjectionPoint(3);