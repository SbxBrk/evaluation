
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Uint8Array, 1, { writable: true, configurable: true, value: Uint8Array });
FuzzerInjectionPoint(2);
Object.defineProperty(Uint8Array, 1, { writable: true, enumerable: true, value: Uint8Array });
FuzzerInjectionPoint(3);