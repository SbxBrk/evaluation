
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
({}).constructor.preventExtensions(v1);
FuzzerInjectionPoint(3);
v1.length = 129;
FuzzerInjectionPoint(4);