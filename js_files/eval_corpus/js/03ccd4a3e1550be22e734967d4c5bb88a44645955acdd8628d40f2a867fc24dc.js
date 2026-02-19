
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date(-1024);
FuzzerInjectionPoint(2);
v4.setDate(157);
FuzzerInjectionPoint(3);
v4.setDate(128);
FuzzerInjectionPoint(4);
v4.setFullYear();
FuzzerInjectionPoint(5);