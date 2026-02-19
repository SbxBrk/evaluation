
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.console;
FuzzerInjectionPoint(2);
v3.trace(undefined, v3, 2147483647n);
FuzzerInjectionPoint(3);