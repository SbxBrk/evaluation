
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.toString = Date;
FuzzerInjectionPoint(2);
this.console.timeLog(this);
FuzzerInjectionPoint(3);