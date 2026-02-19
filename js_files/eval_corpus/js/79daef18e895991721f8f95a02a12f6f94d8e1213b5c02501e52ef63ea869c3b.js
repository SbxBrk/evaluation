
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0];
FuzzerInjectionPoint(2);
const v2 = new Date();
FuzzerInjectionPoint(3);
v2.setYear(v0);
FuzzerInjectionPoint(4);