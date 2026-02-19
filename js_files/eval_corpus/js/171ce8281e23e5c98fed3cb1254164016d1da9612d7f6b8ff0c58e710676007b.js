
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().performance;
FuzzerInjectionPoint(2);
const t1 = v2.measureMemory;
FuzzerInjectionPoint(3);
t1();
FuzzerInjectionPoint(4);
v2.measureMemory();
FuzzerInjectionPoint(5);