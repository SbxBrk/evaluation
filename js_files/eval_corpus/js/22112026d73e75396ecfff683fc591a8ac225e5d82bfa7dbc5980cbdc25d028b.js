
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(29, 29, 29);
FuzzerInjectionPoint(2);
const v3 = v2.fill;

try { v3.call(29); } catch (e) {}