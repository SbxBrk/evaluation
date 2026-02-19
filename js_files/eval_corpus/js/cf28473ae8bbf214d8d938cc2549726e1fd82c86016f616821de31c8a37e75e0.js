
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.raw = Int32Array;
FuzzerInjectionPoint(2);
const v2 = ("63515").constructor;
FuzzerInjectionPoint(3);
v2.raw(Int32Array, v2);
FuzzerInjectionPoint(4);