
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = ([Uint8Array,Int16Array,256])[2];
FuzzerInjectionPoint(2);
const v6 = d8.test;
FuzzerInjectionPoint(3);
try { v6.verifySourcePositions(v4); } catch (e) {}
FuzzerInjectionPoint(4);