
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(256);
FuzzerInjectionPoint(2);
try { Uint32Array.apply("maxByteLength", v3); } catch (e) {}
FuzzerInjectionPoint(3);