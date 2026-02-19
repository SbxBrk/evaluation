
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
const v3 = v2.toLocaleTimeString;
FuzzerInjectionPoint(3);
try { v3.call(-2.0); } catch (e) {}
FuzzerInjectionPoint(4);