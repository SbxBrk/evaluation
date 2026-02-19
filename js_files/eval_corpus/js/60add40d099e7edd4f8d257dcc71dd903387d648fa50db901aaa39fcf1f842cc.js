
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
v2.setMonth(Date, 1751805012);
FuzzerInjectionPoint(3);
const v5 = { [v2]: undefined };
FuzzerInjectionPoint(4);