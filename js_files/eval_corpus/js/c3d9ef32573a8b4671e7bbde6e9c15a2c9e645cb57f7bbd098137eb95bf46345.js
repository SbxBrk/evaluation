
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(4096);
FuzzerInjectionPoint(2);
const v5 = JSON.stringify(v2);
FuzzerInjectionPoint(3);
try { JSON.parse(v5, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(4);