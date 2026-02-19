
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(([5,-9007199254740991]).flat());
FuzzerInjectionPoint(2);