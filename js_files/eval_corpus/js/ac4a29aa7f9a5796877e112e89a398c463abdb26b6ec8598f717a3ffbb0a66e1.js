
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (-2.2250738585072014e-308).toString(8);
FuzzerInjectionPoint(2);
const v4 = new Date();
FuzzerInjectionPoint(3);
v4.setFullYear(v2);
FuzzerInjectionPoint(4);