
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint8Array(Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(2);