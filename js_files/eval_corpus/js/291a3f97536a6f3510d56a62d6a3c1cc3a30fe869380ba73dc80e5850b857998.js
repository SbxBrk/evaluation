
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint8Array.keyFor(2, 9); } catch (e) {}
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);