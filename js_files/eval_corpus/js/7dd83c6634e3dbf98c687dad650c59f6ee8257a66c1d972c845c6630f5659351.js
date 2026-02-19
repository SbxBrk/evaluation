
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
const v2 = v1.profile();
FuzzerInjectionPoint(3);
new BigUint64Array(v2, v1.profileEnd(), v2);
FuzzerInjectionPoint(4);