
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 65537 / 65537;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
const v4 = new Date();
FuzzerInjectionPoint(4);
v4.fractionalSecondDigits = v1;
FuzzerInjectionPoint(5);
v4.toLocaleTimeString(65537, v4);
FuzzerInjectionPoint(6);