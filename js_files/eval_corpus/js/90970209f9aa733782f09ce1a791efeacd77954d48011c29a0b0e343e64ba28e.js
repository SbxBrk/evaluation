
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(1);
FuzzerInjectionPoint(2);
Uint8Array.from(v2);
FuzzerInjectionPoint(3);
try { eval(); } catch (e) {}
FuzzerInjectionPoint(4);