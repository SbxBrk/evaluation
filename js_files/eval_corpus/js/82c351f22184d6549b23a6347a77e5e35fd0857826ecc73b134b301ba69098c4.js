
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
v1.profile(v1, this, v1);
FuzzerInjectionPoint(3);
v1.profileEnd();
FuzzerInjectionPoint(4);
new Int8Array(this, v1, v1);
FuzzerInjectionPoint(5);