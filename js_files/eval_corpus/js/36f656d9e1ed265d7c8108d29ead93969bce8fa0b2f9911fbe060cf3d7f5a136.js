
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array);
FuzzerInjectionPoint(2);
v1.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);