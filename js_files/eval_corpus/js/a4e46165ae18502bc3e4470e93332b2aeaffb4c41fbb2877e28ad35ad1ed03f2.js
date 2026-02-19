
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(156);
FuzzerInjectionPoint(2);
v3[32];
FuzzerInjectionPoint(3);
try { (4294967296).toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(4);