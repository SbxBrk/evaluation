
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
Object.preventExtensions(v1);
FuzzerInjectionPoint(3);
Object.keys(v1);
FuzzerInjectionPoint(4);