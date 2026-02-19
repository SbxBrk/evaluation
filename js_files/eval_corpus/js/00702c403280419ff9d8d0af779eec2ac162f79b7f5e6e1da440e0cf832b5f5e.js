
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
const t1 = v1.log;
FuzzerInjectionPoint(3);
t1(v1);
FuzzerInjectionPoint(4);