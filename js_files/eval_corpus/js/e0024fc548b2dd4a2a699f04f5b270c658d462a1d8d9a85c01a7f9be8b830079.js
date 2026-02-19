
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
v3.hour12 = 4096;
FuzzerInjectionPoint(3);
v3.toLocaleTimeString(65537, v3);
FuzzerInjectionPoint(4);