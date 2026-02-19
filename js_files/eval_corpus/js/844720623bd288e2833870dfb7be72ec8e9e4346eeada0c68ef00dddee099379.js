
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(7, { maxByteLength: 1177 });
FuzzerInjectionPoint(2);
try { v5.grow(-128); } catch (e) {}
FuzzerInjectionPoint(3);