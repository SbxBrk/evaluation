
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { [2130640878]: 2130640878 };
FuzzerInjectionPoint(2);
({}).constructor.getOwnPropertyDescriptors(v1);
FuzzerInjectionPoint(3);