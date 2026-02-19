
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { d: -39898, g: 4294967297 };
FuzzerInjectionPoint(2);
const v3 = { ...v2 };
FuzzerInjectionPoint(3);
Math.acosh(9007199254740990 % 9007199254740990);
FuzzerInjectionPoint(4);