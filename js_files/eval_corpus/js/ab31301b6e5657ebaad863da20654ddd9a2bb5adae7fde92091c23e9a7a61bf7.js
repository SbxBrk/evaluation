
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new SharedArrayBuffer(3, { maxByteLength: 4294967295 });
FuzzerInjectionPoint(2);