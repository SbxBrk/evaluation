
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(-1500104204, Date);
FuzzerInjectionPoint(2);
try { v2.toISOString(); } catch (e) {}
FuzzerInjectionPoint(3);