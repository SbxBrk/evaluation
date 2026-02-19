
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [59867,6,-9372];
FuzzerInjectionPoint(2);
v1.sensitivity = v1;
FuzzerInjectionPoint(3);
try { ("boolean").localeCompare("boolean", "boolean", v1); } catch (e) {}
FuzzerInjectionPoint(4);