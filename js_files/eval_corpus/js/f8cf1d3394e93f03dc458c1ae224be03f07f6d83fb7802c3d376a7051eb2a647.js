
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = JSON.stringify(JSON);
FuzzerInjectionPoint(2);
const v3 = Uint8Array.constructor;
FuzzerInjectionPoint(3);
try { v3(v1, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(4);