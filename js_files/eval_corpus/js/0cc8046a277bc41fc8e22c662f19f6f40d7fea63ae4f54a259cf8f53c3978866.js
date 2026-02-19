
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.debugger;
FuzzerInjectionPoint(2);
const t1 = v1.enable;
FuzzerInjectionPoint(3);
t1();
FuzzerInjectionPoint(4);
v1.disable();
FuzzerInjectionPoint(5);