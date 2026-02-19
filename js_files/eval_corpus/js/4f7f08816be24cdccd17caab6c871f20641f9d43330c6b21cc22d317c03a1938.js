
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(Date);
FuzzerInjectionPoint(2);
try { v2.setMilliseconds(2147483649n); } catch (e) {}
FuzzerInjectionPoint(3);