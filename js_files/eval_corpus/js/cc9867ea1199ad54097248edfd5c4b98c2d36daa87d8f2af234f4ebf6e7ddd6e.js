
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(461);
FuzzerInjectionPoint(2);
try { Uint16Array.apply(Uint8ClampedArray, v2); } catch (e) {}
FuzzerInjectionPoint(3);