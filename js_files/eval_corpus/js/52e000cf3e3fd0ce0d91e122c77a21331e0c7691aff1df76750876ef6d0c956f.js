
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[2] = "PYw";
FuzzerInjectionPoint(2);
Int32Array.raw = Int32Array;
FuzzerInjectionPoint(3);
("63515").constructor.raw(Int32Array);
FuzzerInjectionPoint(4);