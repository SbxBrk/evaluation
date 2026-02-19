
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = SharedArrayBuffer.prototype;
FuzzerInjectionPoint(2);
try { v1.grow(SharedArrayBuffer, v1, v1, SharedArrayBuffer, SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(3);