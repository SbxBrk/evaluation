
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.console;
FuzzerInjectionPoint(2);
v2.context(this, v2, this, v2, this).assert(-1.6202556937774768e+308);
FuzzerInjectionPoint(3);