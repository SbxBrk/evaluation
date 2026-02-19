
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new ArrayBuffer(1.7976931348623157e+308); } catch (e) {}
FuzzerInjectionPoint(2);