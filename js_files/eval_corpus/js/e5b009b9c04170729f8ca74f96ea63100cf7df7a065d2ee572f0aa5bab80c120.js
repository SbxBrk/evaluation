
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (9n).toLocaleString;
FuzzerInjectionPoint(2);
try { v2.call(7); } catch (e) {}
FuzzerInjectionPoint(3);