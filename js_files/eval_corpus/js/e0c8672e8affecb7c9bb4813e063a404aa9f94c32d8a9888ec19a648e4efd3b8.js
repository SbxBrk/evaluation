
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint32Array[2] = 889;
FuzzerInjectionPoint(2);
const v3 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(3);
v3.toSorted();
FuzzerInjectionPoint(4);