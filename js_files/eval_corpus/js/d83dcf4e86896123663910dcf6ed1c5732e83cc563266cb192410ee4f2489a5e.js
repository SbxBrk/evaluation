
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4096,4,-15,-268435456];
FuzzerInjectionPoint(2);
v1[4] = 60760;
FuzzerInjectionPoint(3);
v1.length = 2;
FuzzerInjectionPoint(4);