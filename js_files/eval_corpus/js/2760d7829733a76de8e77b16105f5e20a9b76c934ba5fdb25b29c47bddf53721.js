
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1100);
FuzzerInjectionPoint(2);
try { Int32Array.apply(Uint16Array, v2); } catch (e) {}
FuzzerInjectionPoint(3);