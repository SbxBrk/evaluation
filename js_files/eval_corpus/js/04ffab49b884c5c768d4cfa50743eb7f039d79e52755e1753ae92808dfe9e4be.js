
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("p").replace(/jabc/u, Uint8ClampedArray);
FuzzerInjectionPoint(2);