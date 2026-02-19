
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[11] = Int32Array;
FuzzerInjectionPoint(2);
Object.seal(Int32Array);
FuzzerInjectionPoint(3);
Int32Array[11] **= 256;
FuzzerInjectionPoint(4);