
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-36772,4294967296,4294967296,4294967296];
FuzzerInjectionPoint(2);
const v5 = new Float32Array(4096);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);
v5.toSorted();
FuzzerInjectionPoint(5);