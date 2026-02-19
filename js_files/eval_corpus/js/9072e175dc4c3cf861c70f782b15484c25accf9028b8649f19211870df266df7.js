
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { 6: null, c: true };
FuzzerInjectionPoint(2);
const v4 = d8.serializer;
FuzzerInjectionPoint(3);
const t2 = v4.serialize;
FuzzerInjectionPoint(4);
v4.deserialize(t2(v2));
FuzzerInjectionPoint(5);