
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
v0.maxByteLength = v0;
FuzzerInjectionPoint(3);
const v2 = d8.serializer;
FuzzerInjectionPoint(4);
const t3 = v2.serialize;
FuzzerInjectionPoint(5);
v2.deserialize(t3(v0));
FuzzerInjectionPoint(6);