
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /[v(?:ab)|cde*]/mudsgi;
FuzzerInjectionPoint(2);
try { v2.compile(-268435456, "global"); } catch (e) {}
FuzzerInjectionPoint(3);