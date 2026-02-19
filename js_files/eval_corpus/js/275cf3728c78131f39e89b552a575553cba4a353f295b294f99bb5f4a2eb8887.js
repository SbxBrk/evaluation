
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(Uint32Array);
FuzzerInjectionPoint(2);
v2.lastIndexOf();
FuzzerInjectionPoint(3);