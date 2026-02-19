
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(9);
FuzzerInjectionPoint(2);
v3.includes(1073741825);
FuzzerInjectionPoint(3);