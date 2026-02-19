
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[35] = v0;
FuzzerInjectionPoint(3);
const v1 = { arguments: v0 };
FuzzerInjectionPoint(4);
const v3 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v3.serialize;
FuzzerInjectionPoint(6);
v3.deserialize(t4(v1));
FuzzerInjectionPoint(7);