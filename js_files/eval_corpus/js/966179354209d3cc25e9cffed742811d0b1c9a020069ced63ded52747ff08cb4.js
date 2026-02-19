
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = 9007199254740992n + (9007199254740992n * ~9007199254740992n);
FuzzerInjectionPoint(2);
v3 & v3;
FuzzerInjectionPoint(3);