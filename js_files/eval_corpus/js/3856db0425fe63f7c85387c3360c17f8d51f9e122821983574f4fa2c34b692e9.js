
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.decodeURIComponent();
FuzzerInjectionPoint(2);
this.console.context(v1);
FuzzerInjectionPoint(3);