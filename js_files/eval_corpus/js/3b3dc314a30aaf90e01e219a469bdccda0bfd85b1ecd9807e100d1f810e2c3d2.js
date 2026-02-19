
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.unit = -925762811;
FuzzerInjectionPoint(2);
try { (1).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(3);