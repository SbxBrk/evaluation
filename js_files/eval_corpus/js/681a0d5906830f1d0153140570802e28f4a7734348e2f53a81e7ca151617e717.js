
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Error;
FuzzerInjectionPoint(2);
v3.stackTraceLimit = 9007199254740992;
FuzzerInjectionPoint(3);
v3(9007199254740992);
FuzzerInjectionPoint(4);