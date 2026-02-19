
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date(1024);
FuzzerInjectionPoint(2);
v3.calendar = 1024;
FuzzerInjectionPoint(3);
v3.toLocaleTimeString(65537, v3);
FuzzerInjectionPoint(4);