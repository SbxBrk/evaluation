
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<a>.)\k<a>\8Pj2ha*?/mgiy;
FuzzerInjectionPoint(2);
const v1 = { g: v0 };
FuzzerInjectionPoint(3);
const v3 = d8.serializer;
FuzzerInjectionPoint(4);
const t3 = v3.serialize;
FuzzerInjectionPoint(5);
v3.deserialize(t3(v1));
FuzzerInjectionPoint(6);