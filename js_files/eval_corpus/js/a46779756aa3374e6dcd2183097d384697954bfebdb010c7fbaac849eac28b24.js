
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date(-1024);
FuzzerInjectionPoint(2);
v3.timeZone = "UTC";
FuzzerInjectionPoint(3);
v3.toLocaleTimeString(-1024, v3);
FuzzerInjectionPoint(4);