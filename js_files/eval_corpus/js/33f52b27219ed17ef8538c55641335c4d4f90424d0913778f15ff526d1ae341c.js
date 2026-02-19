
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("boolean").link("boolean", "boolean", "boolean")[8];
FuzzerInjectionPoint(2);
try { eval(v2); } catch (e) {}
FuzzerInjectionPoint(3);