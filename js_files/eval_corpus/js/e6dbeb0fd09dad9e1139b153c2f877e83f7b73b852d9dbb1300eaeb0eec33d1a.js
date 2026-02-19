
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify(Uint8ClampedArray, 2147483648, 2147483648);
FuzzerInjectionPoint(2);