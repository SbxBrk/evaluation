
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(240);
FuzzerInjectionPoint(2);
const v4 = new Int32Array();
FuzzerInjectionPoint(3);
try { v4.set(v2); } catch (e) {}
FuzzerInjectionPoint(4);