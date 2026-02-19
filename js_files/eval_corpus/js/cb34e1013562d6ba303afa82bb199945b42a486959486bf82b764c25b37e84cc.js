
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date(1073741825);
FuzzerInjectionPoint(2);
v4.timeZone = -14;
FuzzerInjectionPoint(3);
v4["setHours"](618759.6039767794);
FuzzerInjectionPoint(4);
v4.toLocaleTimeString(1073741825, v4);
FuzzerInjectionPoint(5);