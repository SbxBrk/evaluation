
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer(0, ArrayBuffer);
FuzzerInjectionPoint(2);
const v3 = v2.slice;
FuzzerInjectionPoint(3);
try { v3.call(0); } catch (e) {}
FuzzerInjectionPoint(4);