
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v2 = new Uint32Array(v0, v0, v0);
FuzzerInjectionPoint(3);
v0.constructor.seal(v2);
FuzzerInjectionPoint(4);