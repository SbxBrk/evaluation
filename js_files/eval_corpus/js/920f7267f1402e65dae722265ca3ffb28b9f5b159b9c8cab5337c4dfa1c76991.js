
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("undefined").toUpperCase;
FuzzerInjectionPoint(2);
try { v1(v1, "undefined", v1, "undefined"); } catch (e) {}
FuzzerInjectionPoint(3);