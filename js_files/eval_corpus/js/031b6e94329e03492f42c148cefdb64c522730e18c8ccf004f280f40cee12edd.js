
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Proxy(Uint32Array, {});
FuzzerInjectionPoint(2);
Int16Array in v4;
FuzzerInjectionPoint(3);