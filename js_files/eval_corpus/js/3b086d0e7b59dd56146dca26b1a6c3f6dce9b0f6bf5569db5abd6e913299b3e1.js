
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray++;
FuzzerInjectionPoint(2);
JSON.stringify(Uint8ClampedArray, 4096, 4096);
FuzzerInjectionPoint(3);