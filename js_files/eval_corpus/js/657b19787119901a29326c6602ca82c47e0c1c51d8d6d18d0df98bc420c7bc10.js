
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.serializer;
FuzzerInjectionPoint(2);
const v2 = v1.serialize;
FuzzerInjectionPoint(3);
v1.deserialize(v2(v2()));
FuzzerInjectionPoint(4);