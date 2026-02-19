
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
({}).constructor.preventExtensions(v1).concat(1073741824);
FuzzerInjectionPoint(3);