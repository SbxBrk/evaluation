
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
{ maxByteLength: 257 } - Math;
FuzzerInjectionPoint(2);
try { Math(); } catch (e) {}
FuzzerInjectionPoint(3);