
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ({}).constructor;
FuzzerInjectionPoint(2);
v1.preventExtensions(v1);
FuzzerInjectionPoint(3);
v1.values(v1);
FuzzerInjectionPoint(4);