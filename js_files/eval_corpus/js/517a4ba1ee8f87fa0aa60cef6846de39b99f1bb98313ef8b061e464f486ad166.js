
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[11] = Int32Array;
FuzzerInjectionPoint(2);
Object.preventExtensions(Int32Array);
FuzzerInjectionPoint(3);
Object.seal(Int32Array);
FuzzerInjectionPoint(4);