
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { ArrayBuffer.apply(ArrayBuffer, ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(2);