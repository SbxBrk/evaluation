
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
Reflect.defineProperty(v1, 3271, Reflect);
FuzzerInjectionPoint(3);