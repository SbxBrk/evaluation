
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
Date.parse(v1.toLocaleTimeString(Date));
FuzzerInjectionPoint(3);