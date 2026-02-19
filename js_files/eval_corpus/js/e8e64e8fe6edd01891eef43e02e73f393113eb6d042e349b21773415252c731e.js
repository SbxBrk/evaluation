
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakRef(Object);
FuzzerInjectionPoint(2);
v2.constructor;
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);