
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array();
FuzzerInjectionPoint(2);
v3.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
Float32Array.from(v3);
FuzzerInjectionPoint(4);