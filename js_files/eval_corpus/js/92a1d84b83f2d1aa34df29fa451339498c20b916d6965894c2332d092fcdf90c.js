
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3[79] = undefined;
FuzzerInjectionPoint(3);
v3.indexOf();
FuzzerInjectionPoint(4);