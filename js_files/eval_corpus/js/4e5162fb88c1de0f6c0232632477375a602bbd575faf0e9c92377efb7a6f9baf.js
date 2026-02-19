
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Int16Array;
FuzzerInjectionPoint(3);
const v3 = new v2(v2, v2, v2, v1);
FuzzerInjectionPoint(4);
v3.Iterator;
FuzzerInjectionPoint(5);