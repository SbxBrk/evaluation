
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
this.console.time();
FuzzerInjectionPoint(3);
v1.table();
FuzzerInjectionPoint(4);
v1.timeEnd();
FuzzerInjectionPoint(5);