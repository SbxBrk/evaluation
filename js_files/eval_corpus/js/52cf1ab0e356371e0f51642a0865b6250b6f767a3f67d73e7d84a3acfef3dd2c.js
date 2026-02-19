
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new ArrayBuffer();
FuzzerInjectionPoint(2);
new Int8Array(Int8Array);
FuzzerInjectionPoint(3);