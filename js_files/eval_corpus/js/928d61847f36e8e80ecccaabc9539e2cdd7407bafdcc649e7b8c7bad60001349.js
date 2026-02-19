
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint8Array.prototype;
FuzzerInjectionPoint(2);
try { v1.fill(Uint8Array, Uint8Array, Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(3);