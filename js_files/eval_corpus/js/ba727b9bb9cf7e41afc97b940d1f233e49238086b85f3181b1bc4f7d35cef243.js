
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(2);
Math.constructor.entries(Int16Array);
FuzzerInjectionPoint(3);