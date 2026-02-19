
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.console;
FuzzerInjectionPoint(2);
new Int8Array(v2.profile(), v2.profileEnd(), v2);
FuzzerInjectionPoint(3);