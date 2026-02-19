
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(6, { maxByteLength: 233 });
FuzzerInjectionPoint(2);
try { v5.grow(3n); } catch (e) {}
FuzzerInjectionPoint(3);