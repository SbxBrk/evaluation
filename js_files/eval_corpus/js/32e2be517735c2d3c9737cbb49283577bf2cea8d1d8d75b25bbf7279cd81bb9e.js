
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
const v3 = v2.toDateString;
FuzzerInjectionPoint(3);
try { v3.call(-1); } catch (e) {}
FuzzerInjectionPoint(4);