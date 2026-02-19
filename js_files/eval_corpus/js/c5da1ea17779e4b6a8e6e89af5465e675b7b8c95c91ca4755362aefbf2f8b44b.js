
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("bigint").trimEnd.name.repeat();
FuzzerInjectionPoint(2);
v3.lastIndexOf(v3);
FuzzerInjectionPoint(3);