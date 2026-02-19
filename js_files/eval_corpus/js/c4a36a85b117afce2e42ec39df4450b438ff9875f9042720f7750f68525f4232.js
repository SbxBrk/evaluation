
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1415, { maxByteLength: 1415 });
FuzzerInjectionPoint(2);
try { v4.grow(); } catch (e) {}
FuzzerInjectionPoint(3);