
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 65537 / 65537;
FuzzerInjectionPoint(2);
const v3 = new Date(65537);
FuzzerInjectionPoint(3);
v3.fractionalSecondDigits = v1;
FuzzerInjectionPoint(4);
v3.toLocaleTimeString(65537, v3);
FuzzerInjectionPoint(5);