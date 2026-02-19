
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,-2.0];
FuzzerInjectionPoint(2);
v0.localeMatcher = v0;
FuzzerInjectionPoint(3);
try { ("toString").localeCompare("8", "toString", v0); } catch (e) {}
FuzzerInjectionPoint(4);