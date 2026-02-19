
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.bind(Uint8Array, Uint8Array, Uint8Array, Uint8Array).prototype;
FuzzerInjectionPoint(2);