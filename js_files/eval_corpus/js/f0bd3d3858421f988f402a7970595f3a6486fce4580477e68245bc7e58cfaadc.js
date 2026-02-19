
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(2);
try { v3.__defineSetter__(2147483648n, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(3);