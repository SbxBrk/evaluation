
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.raw = Int32Array;
FuzzerInjectionPoint(2);
const v3 = ("63515").constructor;
FuzzerInjectionPoint(3);
v3.raw(Int32Array, v3, "2119244236");
FuzzerInjectionPoint(4);