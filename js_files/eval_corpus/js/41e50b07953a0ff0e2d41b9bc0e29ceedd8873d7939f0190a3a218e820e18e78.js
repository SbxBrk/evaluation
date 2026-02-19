
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(1);
FuzzerInjectionPoint(2);
Uint8Array.unit = Uint8Array;
FuzzerInjectionPoint(3);
try { v2.toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(4);