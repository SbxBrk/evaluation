
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.raw = Int32Array;
FuzzerInjectionPoint(2);
("63515").constructor.raw(Int32Array);
FuzzerInjectionPoint(3);