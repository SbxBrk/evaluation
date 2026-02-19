
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(7);
FuzzerInjectionPoint(2);
try { Uint32Array.from(v2); } catch (e) {}
FuzzerInjectionPoint(3);