
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const t1 = v1.Number;
FuzzerInjectionPoint(3);
t1(v1).toExponential();
FuzzerInjectionPoint(4);