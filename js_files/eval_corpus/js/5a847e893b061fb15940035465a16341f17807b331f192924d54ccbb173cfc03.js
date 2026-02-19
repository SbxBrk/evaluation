
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
try { v2.setMinutes(v2, v2, -4272n); } catch (e) {}
FuzzerInjectionPoint(3);