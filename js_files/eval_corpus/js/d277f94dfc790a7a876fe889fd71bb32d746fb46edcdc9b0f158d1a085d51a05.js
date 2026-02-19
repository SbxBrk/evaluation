
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object[3] = -Infinity;
FuzzerInjectionPoint(2);
const v3 = ({}).constructor;
FuzzerInjectionPoint(3);
v3.preventExtensions(v3);
FuzzerInjectionPoint(4);
v3.values(v3);
FuzzerInjectionPoint(5);