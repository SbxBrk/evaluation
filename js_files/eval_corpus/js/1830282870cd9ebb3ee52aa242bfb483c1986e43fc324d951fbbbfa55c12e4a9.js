
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { [1000000000000.0]: -698940688 };
FuzzerInjectionPoint(2);
const t1 = v2[1000000000000];
FuzzerInjectionPoint(3);
t1[1000000000000] = v2;
FuzzerInjectionPoint(4);