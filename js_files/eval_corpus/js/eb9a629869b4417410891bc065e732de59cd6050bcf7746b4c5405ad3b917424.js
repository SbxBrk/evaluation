
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v3 = { type: v2 };
FuzzerInjectionPoint(3);
const v5 = d8.serializer;
FuzzerInjectionPoint(4);
const t3 = v5.serialize;
FuzzerInjectionPoint(5);
v5.deserialize(t3(v3));
FuzzerInjectionPoint(6);