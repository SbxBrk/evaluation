
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(3);