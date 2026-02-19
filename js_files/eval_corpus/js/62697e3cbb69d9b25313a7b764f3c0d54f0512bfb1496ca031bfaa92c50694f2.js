
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [14,-9007199254740992,10,11,-4294967295,129,54284,-9323];
FuzzerInjectionPoint(2);
({}).constructor.getOwnPropertyDescriptor(v1, 0.0);
FuzzerInjectionPoint(3);