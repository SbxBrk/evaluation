
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(0);
FuzzerInjectionPoint(2);
v2.setYear(0);
FuzzerInjectionPoint(3);
v2.setDate();
FuzzerInjectionPoint(4);