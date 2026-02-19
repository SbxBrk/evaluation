
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v2 = v1.entries();
FuzzerInjectionPoint(3);
try { v2.take(); } catch (e) {}
FuzzerInjectionPoint(4);