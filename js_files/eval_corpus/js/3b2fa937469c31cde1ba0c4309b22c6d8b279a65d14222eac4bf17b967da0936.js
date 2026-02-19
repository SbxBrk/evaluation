
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(-1024);
FuzzerInjectionPoint(2);
v2.setDate(v2);
FuzzerInjectionPoint(3);
v2.setFullYear(-1024);
FuzzerInjectionPoint(4);
v2.setSeconds(-1024);
FuzzerInjectionPoint(5);