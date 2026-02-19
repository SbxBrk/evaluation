
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (32).constructor;
FuzzerInjectionPoint(2);
v1.parseInt(v1, 32);
FuzzerInjectionPoint(3);