
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
v1.set();
FuzzerInjectionPoint(3);
const v3 = { c: v1 };
FuzzerInjectionPoint(4);
d8.serializer.serialize(v3);
FuzzerInjectionPoint(5);