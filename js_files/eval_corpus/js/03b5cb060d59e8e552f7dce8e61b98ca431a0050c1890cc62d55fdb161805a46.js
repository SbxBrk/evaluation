
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
v1.profileEnd();
FuzzerInjectionPoint(3);
v1.context(this, v1).profile();
FuzzerInjectionPoint(4);