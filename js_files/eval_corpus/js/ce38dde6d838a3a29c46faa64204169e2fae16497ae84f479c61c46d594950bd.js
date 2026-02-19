
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int16Array.prototype;
FuzzerInjectionPoint(2);
try { v1.at(); } catch (e) {}
FuzzerInjectionPoint(3);