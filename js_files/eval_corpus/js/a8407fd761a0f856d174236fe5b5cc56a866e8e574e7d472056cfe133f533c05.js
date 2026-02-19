
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date(1073741825);
FuzzerInjectionPoint(2);
v3.setUTCMinutes(-14, v3);
FuzzerInjectionPoint(3);
v3.timeZone = -14;
FuzzerInjectionPoint(4);
v3.toLocaleTimeString(1073741825, v3);
FuzzerInjectionPoint(5);