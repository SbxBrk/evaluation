
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
const t1 = v2.constructor;
FuzzerInjectionPoint(3);
const v4 = new t1(6);
FuzzerInjectionPoint(4);
Float32Array.from(v4);
FuzzerInjectionPoint(5);