
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
v2.fractionalSecondDigits = 3;
FuzzerInjectionPoint(3);
v2.toLocaleTimeString(3, v2);
FuzzerInjectionPoint(4);