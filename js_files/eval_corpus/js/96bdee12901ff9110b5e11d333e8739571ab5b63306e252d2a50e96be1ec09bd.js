
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
const v2 = v1.toJSON;
FuzzerInjectionPoint(3);
try { v2(); } catch (e) {}
FuzzerInjectionPoint(4);