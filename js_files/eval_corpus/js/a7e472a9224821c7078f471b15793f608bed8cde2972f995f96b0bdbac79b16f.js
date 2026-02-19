
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([1073741823,-5]).join(2147483647n);
FuzzerInjectionPoint(2);
Int16Array.name.charCodeAt(v2);
FuzzerInjectionPoint(3);