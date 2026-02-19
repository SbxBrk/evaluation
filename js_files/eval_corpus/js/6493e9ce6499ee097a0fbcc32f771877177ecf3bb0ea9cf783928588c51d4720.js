
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Set.prototype;
FuzzerInjectionPoint(2);
const v2 = { d: v1 };
FuzzerInjectionPoint(3);
const t2 = d8.serializer.serialize;
FuzzerInjectionPoint(4);
t2(v2);
FuzzerInjectionPoint(5);