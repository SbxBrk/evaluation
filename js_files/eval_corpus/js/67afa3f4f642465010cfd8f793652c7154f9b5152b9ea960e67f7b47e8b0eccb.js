
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(2);
const v3 = d8.serializer;
FuzzerInjectionPoint(3);
const t2 = v3.serialize;
FuzzerInjectionPoint(4);
v3.deserialize(t2(v1));
FuzzerInjectionPoint(5);