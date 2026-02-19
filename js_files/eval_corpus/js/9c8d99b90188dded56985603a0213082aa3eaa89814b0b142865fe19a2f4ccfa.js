
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
try { v2.setUTCFullYear(512n); } catch (e) {}
FuzzerInjectionPoint(3);