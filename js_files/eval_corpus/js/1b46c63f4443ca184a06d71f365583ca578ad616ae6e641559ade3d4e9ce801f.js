
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([24903]).flat();
FuzzerInjectionPoint(2);
v1[0] = v1;
FuzzerInjectionPoint(3);
v1.shift();
FuzzerInjectionPoint(4);