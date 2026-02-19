
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.serializer;
FuzzerInjectionPoint(2);
const t1 = v2.constructor;
FuzzerInjectionPoint(3);
v2.serialize(t1(-4179n));
FuzzerInjectionPoint(4);