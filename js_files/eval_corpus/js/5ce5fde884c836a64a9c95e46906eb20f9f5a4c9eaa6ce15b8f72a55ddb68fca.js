
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.d = this;
FuzzerInjectionPoint(2);
delete this.d;
FuzzerInjectionPoint(3);
let {...v2} = this;
FuzzerInjectionPoint(4);